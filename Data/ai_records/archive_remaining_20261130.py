"""Bounded public-source preservation. Never changes the research workbook."""
import base64, copy, csv, hashlib, html as esc, json, mimetypes, re, subprocess
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from urllib.parse import urljoin, urlparse
from lxml import html, etree

ROOT = Path(__file__).resolve().parents[2]
DATE = '2026-11-30'
BASE = ROOT / 'Data/source_archive'
INPUT = json.loads(Path('/private/tmp/ps101-archive-inputs.json').read_text())
OLD = json.loads((BASE/'archive-manifest-2026-11-12.json').read_text())
DONE = {r['item_id'] for r in OLD}
STYLE = 'body{max-width:1000px;margin:35px auto;padding:20px;font:18px/1.55 Arial}img{max-width:100%;height:auto}pre{white-space:pre-wrap}td,th{padding:10px;border:1px solid #bbb;text-align:left;vertical-align:top}table{border-collapse:collapse}a{overflow-wrap:anywhere}.notice{background:#fff0cc;padding:16px}'
def rel(p): return str(Path(p).relative_to(ROOT))
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def page(title, body): return '<!doctype html><html><head><meta charset="utf-8"><title>'+esc.escape(title)+'</title><style>'+STYLE+'</style></head><body>'+body+'</body></html>'
def link(p, label, start): return '<a href="'+esc.escape(__import__('os').path.relpath(p,start),quote=True)+'">'+esc.escape(label)+'</a>'
def fetch(url, p, limit=8000000):
    hdr=p.with_suffix(p.suffix+'.headers')
    if p.exists() and hdr.exists():
        h=hdr.read_text(errors='replace'); codes=re.findall(r'^HTTP/\S+ (\d+)',h,re.M); types=re.findall(r'^content-type:\s*([^\r\n]+)',h,re.I|re.M)
        return {'url':url,'http_status':codes[-1] if codes else '', 'final_url':url,'content_type':types[-1] if types else '', 'curl_code':0,'error':'','path':rel(p),'reused_capture':True}
    proc=subprocess.run(['curl','-sS','-L','--max-redirs','5','--connect-timeout','10','--max-time','25','--max-filesize',str(limit),'-A','Mozilla/5.0 (compatible; research archive)','-D',str(hdr),'-o',str(p),'-w','%{http_code}\n%{url_effective}\n%{content_type}',url],capture_output=True,text=True)
    info=proc.stdout.splitlines()
    return {'url':url,'http_status':info[0] if info else '', 'final_url':info[1] if len(info)>1 else url,'content_type':info[2] if len(info)>2 else '', 'curl_code':proc.returncode,'error':proc.stderr.strip(),'path':rel(p) if p.exists() else None}
def clean(node):
    node=copy.deepcopy(node)
    for x in node.xpath('.//script|.//style|.//noscript|.//nav|.//form|.//button|.//svg'):
        x.drop_tree()
    return node
def txt(node):
    n=clean(node)
    for x in n.iter():
        if x.tag in ['p','div','section','h1','h2','h3','li','br','blockquote','time','tr']: x.tail='\n'+(x.tail or '')
    return '\n'.join(s for line in n.text_content().splitlines() if (s:=re.sub(r'\s+',' ',line).strip()))

legacy_extra={
 'ME-SEN-TJ-004':['jackson-instagram-caption.txt','jackson-instagram-pledge.jpg'],
 'ME-SEN-TJ-006':['jackson-yard-sign.jpg'],
 'ME-SEN-SC-004':['collins-email-2401268.html','collins-email-2401268.txt'],
 'ME-SEN-DEB-002':['debate-oct15-pbs.html'],
 'ME-SEN-DEB-001':['debate-oct6-secondary.html'],
 'L001':['reddit-L001-user-supplied.png','reddit-L001-america-pac-door-hanger.png','reddit-L001-notes.txt'],
 'L009':['L009-user-door-hanger.png','L009-notes.txt'],
 'L002':['mailer-report.html']}

def process(r):
    id=r['id']; d=BASE/r['race']/id; d.mkdir(parents=True,exist_ok=True)
    result={**r,'capture_date':DATE,'images':[],'media_links':[],'legacy_files':[],'limitations':[]}
    for p in r.get('legacy',[]):
        f=ROOT/p
        if f.is_file(): result['legacy_files'].append({'path':p,'sha256':sha(f)})
    for name in legacy_extra.get(id,[]):
        f=BASE/'ME-SEN/broader-search'/name
        if f.exists() and rel(f) not in [x['path'] for x in result['legacy_files']]: result['legacy_files'].append({'path':rel(f),'sha256':sha(f)})
    u=r['url']
    if not u.startswith('http'):
        result['status']='no source URL'; result['limitations'].append('Search description only; no source artifact to download.')
        return finish(result,d,'')
    p=d/('capture-'+DATE+'.html'); response=fetch(u,p); result['response']=response
    raw=p.read_bytes() if p.exists() else b''
    if raw: result['html_sha256']=sha(p)
    try: tree=html.fromstring(raw,parser=html.HTMLParser(encoding='utf-8'))
    except Exception: tree=html.fromstring('<html><body></body></html>')
    title=' '.join(tree.xpath('//title/text()'))
    full=txt(tree)
    blocked=response['curl_code']!=0 or not response['http_status'].startswith('2') or bool(re.search(r'just a moment|access denied|attention required|page not found|not found|robot or human',title,re.I)) or (len(full)<5000 and bool(re.search(r'verify you are human|prove your humanity|enable javascript and cookies to continue',full,re.I)))
    result['page_title']=title
    result['status']='blocked or unavailable' if blocked else 'page captured; completeness review needed'
    if blocked: result['limitations'].append('Response is unavailable/access challenge; raw response is diagnostic, not the source content.')
    main=tree.xpath('//article[contains(@class,"h-entry")]') or tree.xpath('//article') or tree.xpath('//main') or tree.xpath('//body') or [tree]
    body=clean(main[0]); bodytext=txt(body)
    meta={n.get('property') or n.get('name'):n.get('content') for n in tree.xpath('//meta[@content]') if (n.get('property') or n.get('name') or '').startswith(('og:','twitter:','description'))}
    result['metadata']=meta
    social=any(x in urlparse(u).netloc for x in ['instagram.com','x.com','twitter.com','reddit.com'])
    video=any(x in urlparse(u).netloc for x in ['youtube.com','youtu.be'])
    if social:
        result['limitations'].append('Social HTML/metadata may omit carousel slides, comments, or full caption. No image OCR or video transcription performed.')
        if not blocked: result['status']='social page captured; post completeness TODO'
    if video:
        result['limitations'].append('Watch page saved where accessible; video recording not downloaded. Existing captions, if linked below, are retained separately.')
        if not blocked: result['status']='video landing page only'
    if not blocked:
        (d/('full-page-text-'+DATE+'.txt')).write_text('SOURCE: '+u+'\nCAPTURE DATE: '+DATE+'\nSCOPE: Extracted webpage text; not an audiovisual transcript. Navigation may remain.\n\n'+full+'\n')
        if not video:
            trans=ROOT/'Data/transcripts'/(id+'-page-text-'+DATE+'.txt')
            trans.parent.mkdir(exist_ok=True)
            trans.write_text('SOURCE: '+u+'\nCAPTURE DATE: '+DATE+'\nSCOPE: Machine-extracted article/main page text. Image text and audio not transcribed; completeness requires review. Social metadata is explicitly separated.\n\n'+bodytext+ ('\n\nPAGE METADATA (not additional spoken text):\n'+json.dumps(meta,indent=2,ensure_ascii=False) if social else '')+'\n')
            result['transcript_path']=rel(trans); result['transcript_sha256']=sha(trans)
        imgs=[]
        for n in body.xpath('.//img'):
            src=n.get('data-src') or n.get('src')
            if src and not src.startswith('data:'): imgs.append((urljoin(response['final_url'],src),n))
        for k in ['og:image','twitter:image']:
            if meta.get(k): imgs.append((urljoin(response['final_url'],meta[k]),None))
        saved={}
        for iu,n in imgs:
            if iu in saved: continue
            if len(saved)>=10:
                result['limitations'].append('More than 10 image URLs; remaining image references retained in original HTML.'); break
            if not iu.startswith(('https://','http://')): continue
            ext=Path(urlparse(iu).path).suffix.lower()
            if ext not in ['.jpg','.png','.jpeg','.webp','.gif','.svg']: ext='.img'
            ip=d/'images'/('image-'+str(len(saved)+1)+ext); ip.parent.mkdir(exist_ok=True)
            ir=fetch(iu,ip,6000000); ir['saved']=ir['curl_code']==0 and ir['http_status'].startswith('2') and ir['content_type'].startswith('image/') and ip.exists()
            if ir['saved']: ir['sha256']=sha(ip)
            else: result['limitations'].append('Image unavailable: '+iu)
            result['images'].append(ir); saved[iu]=ir
        for n in body.xpath('.//img'):
            iu=urljoin(response['final_url'],n.get('data-src') or n.get('src') or '')
            ir=saved.get(iu)
            if ir and ir['saved']:
                n.set('src','data:'+ir['content_type'].split(';')[0]+';base64,'+base64.b64encode((ROOT/ir['path']).read_bytes()).decode())
            else:
                n.tag='p'; n.text='[Image not bundled: '+iu+']'; n.attrib.clear()
            for attr in ['srcset','data-src','data-srcset','loading']: n.attrib.pop(attr,None)
        for iu,ir in saved.items():
            if ir['saved'] and not any(iu==v[0] and v[1] is not None for v in imgs):
                im=etree.SubElement(body,'img'); im.set('src','data:'+ir['content_type'].split(';')[0]+';base64,'+base64.b64encode((ROOT/ir['path']).read_bytes()).decode());im.set('alt','Page metadata image; may be a thumbnail or site image')
    for n in tree.xpath('//iframe[@src]|//video[@src]|//audio[@src]|//source[@src]|//a[@href]'):
        v=n.get('src') or n.get('href') or ''
        if n.tag!='a' or re.search(r'youtu|vimeo|\.mp[34]|\.m3u8|drive.google',v): result['media_links'].append(urljoin(u,v))
    if result['media_links']: result['limitations'].append('Linked audio/video/files were not bundled; URLs are retained in the manifest.')
    for n in body.xpath('.//iframe|.//video|.//audio|.//source|.//object|.//embed'):
        n.tag='p'; n.text='[Embedded media not bundled; see source URL and manifest]'; n.attrib.clear()
    for n in body.iter():
        for attr in list(n.attrib):
            if attr in ['style','class','id'] or attr.startswith('on'): del n.attrib[attr]
        if n.get('href'):
            if n.get('href').lower().startswith('javascript:'): n.attrib.pop('href')
            else: n.set('href',urljoin(u,n.get('href')))
    content='' if blocked else html.tostring(body,encoding='unicode')
    if social and not blocked: content='<h2>Page metadata (caption may be truncated)</h2><pre>'+esc.escape(json.dumps(meta,indent=2,ensure_ascii=False))+'</pre>'+content
    recovered=d/'web-extraction-2026-11-30.txt'
    if blocked and recovered.exists():
        extracted=recovered.read_text()
        lines=re.findall(r'^L\d+: ?(.*)$',extracted,re.M)
        if lines:
            rtext='\n'.join(lines)
            trans=ROOT/'Data/transcripts'/(id+'-recovered-page-text-'+DATE+'.txt')
            trans.write_text('SOURCE: '+u+'\nRECOVERY DATE: '+DATE+'\nSCOPE: Alternate web-reader extraction, potentially cached. Not original HTML or a new audiovisual transcript. Reader line markers removed; navigation may remain. Raw reader output and crawl metadata retained in source folder.\n\n'+rtext+'\n')
            result['status']='text recovered; original HTML blocked'
            result['transcript_path']=rel(trans);result['transcript_sha256']=sha(trans)
            result['recovered_text_path']=rel(recovered);result['recovered_text_sha256']=sha(recovered)
            result['limitations'].append('Alternate reader text recovered; original layout/images unavailable. Reader crawl date may predate recovery date.')
            content='<h2>Recovered page text (alternate reader)</h2><pre>'+esc.escape(rtext)+'</pre>'
    return finish(result,d,content)

def finish(r,d,content):
    notice='Capture date is not publication date. This derived reading copy does not reproduce original styling. Image text and audio have not been transcribed. Coding and sample eligibility are unchanged.'
    body='<h1>'+esc.escape(r['id'])+'</h1><p>Source: <a href="'+esc.escape(r['url'],quote=True)+'">'+esc.escape(r['url'])+'</a></p><p>'+esc.escape(r['status'])+'</p><div class="notice">'+notice+'</div>'
    if not r['url'].startswith('http'): body=body.replace('<a href="'+esc.escape(r['url'],quote=True)+'">'+esc.escape(r['url'])+'</a>',esc.escape(r['url']))
    body+='<h2>Limits and remaining work</h2><ul>'+''.join('<li>'+esc.escape(x)+'</li>' for x in r['limitations'])+'</ul>'
    if r.get('transcript_path'): body+='<p>'+link(ROOT/r['transcript_path'],'New page-text transcript',d)+'</p>'
    if r['legacy_files']:
        body+='<h2>Preserved earlier evidence</h2><p>These files retain their original scope and date; research notes are not full transcripts.</p><ul>'+''.join('<li>'+link(ROOT/x['path'],Path(x['path']).name,d)+'</li>' for x in r['legacy_files'])+'</ul>'
    body+='<hr>'+content
    rp=d/'offline-reading-2026-11-30.html'; rp.write_text(page(r['id'],body))
    r['reading_path']=rel(rp)
    (d/'archive-manifest-2026-11-30.json').write_text(json.dumps(r,indent=2,ensure_ascii=False))
    return r

jobs=[]
for r in INPUT['Collection']:
    if r['item_id'] in DONE: continue
    jobs.append({'id':r['item_id'],'race':r['race_id'],'sheet':'Collection','url':r['source_url'],'legacy':[r[k] for k in ['archive_path','transcript_path'] if r.get(k) and r[k]!='TODO']})
for r in INPUT['Access and leads']:
    jobs.append({'id':r['Lead ID'],'race':'leads','sheet':'Access and leads','url':r['Link / search'],'legacy':[]})
results=[]
with ThreadPoolExecutor(max_workers=6) as ex:
    futures={ex.submit(process,r):r for r in jobs}
    for f in as_completed(futures):
        try:
            r=f.result();results.append(r);print(r['id'],r['status'],len(r['images']),'images',flush=True)
        except Exception as e:
            r=futures[f]; print('ERROR',r['id'],repr(e),flush=True);results.append({**r,'status':'processing error','error':repr(e)})
results.sort(key=lambda r:(r['sheet'],r['id']))
(BASE/'archive-manifest-2026-11-30.json').write_text(json.dumps(results,indent=2,ensure_ascii=False))
rows=[]
for r in results:
    rows.append('<tr><td>'+esc.escape(r['id'])+'</td><td>'+esc.escape(r['sheet'])+'</td><td>'+esc.escape(r['status'])+'</td><td>'+(link(ROOT/r['reading_path'],'Open local record',BASE) if r.get('reading_path') else '')+'</td><td><a href="'+esc.escape(r['url'],quote=True)+'">Original source</a></td></tr>')
summary='<h1>Remaining source archives — November 30, 2026</h1><p>All remaining Collection entries and all Access and leads entries were checked. Leads remain leads, not approved sample items. The 11 previous archives are unchanged. Workbook values and paths are unchanged; use this index to locate new copies.</p><p>Saved HTML is not necessarily complete content: social pages, paywalls and video pages require the limitations shown in each record. Older evidence is linked separately. No new image or audio transcription was performed.</p><table><tr><th>ID</th><th>Sheet</th><th>Capture result</th><th>Local archive</th><th>Source</th></tr>'+''.join(rows)+'</table>'
(BASE/'Archive review 2026-11-30.html').write_text(page('Archive review',summary))
manual=[]
for r in results:
    tasks=[]
    if r['status']=='blocked or unavailable':tasks.append('Save source manually; automated access remained blocked.')
    if r['status']=='text recovered; original HTML blocked':tasks.append('Text preserved. Optional: save original page layout and images manually.')
    if r['status']=='video landing page only':tasks.append('Save recording if needed; only watch-page HTML/thumbnail captured. Check linked earlier captions before transcribing.')
    if r['status']=='social page captured; post completeness TODO':tasks.append('Check full caption and carousel against saved post. Save missing slides or recording; archived image may be a thumbnail.')
    if r.get('media_links') and r['status']!='video landing page only':tasks.append('Inspect linked recordings/files if part of the chosen research unit; they are not bundled.')
    if any('Image unavailable:' in t or 'More than 10' in t for t in r.get('limitations',[])):tasks.append('Some page image references were skipped or unavailable; inspect the source for substantive missing images.')
    if tasks:manual.append('<tr><td>'+esc.escape(r['id'])+'</td><td>'+esc.escape(' '.join(tasks))+'</td><td>'+link(ROOT/r['reading_path'],'Local record and links',BASE)+'</td><td><a href="'+esc.escape(r['url'],quote=True)+'">Original</a></td></tr>')
todo=BASE/'Manual capture checklist 2026-11-30.html'
todo.write_text(page('Manual capture checklist','<h1>Manual capture checklist</h1><p>Only pursue media needed for the final sample. Saving a page does not establish campaign authorization or inclusion. Image transcription and video review remain with the researcher.</p><table><tr><th>ID</th><th>Remaining task</th><th>Saved evidence</th><th>Source</th></tr>'+''.join(manual)+'</table>'))
summary=summary.replace('<table>', '<p>'+link(todo,'Open the manual capture checklist',BASE)+'</p><table>',1)
(BASE/'Archive review 2026-11-30.html').write_text(page('Archive review',summary))
with (BASE/'archive-review-2026-11-30.csv').open('w') as f:
    w=csv.writer(f);w.writerow(['item_id','sheet','source_url','capture_result','reading_path','transcript_path','remaining_work'])
    for r in results:w.writerow([r['id'],r['sheet'],r['url'],r['status'],r.get('reading_path',''),r.get('transcript_path',''),' | '.join(r.get('limitations',[]))])
print('DONE',len(results),flush=True)
