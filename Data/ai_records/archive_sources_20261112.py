import json, shutil, hashlib, re, copy, sys, mimetypes
from pathlib import Path
from urllib.parse import urljoin, urlparse
from lxml import html, etree
ROOT=Path('/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101')
TMP=Path('/private/tmp/ps101-archive-20261112')
items=json.loads(Path('/private/tmp/archive-items.json').read_text())
def clean(e):
    e=copy.deepcopy(e)
    for n in e.xpath('.//script|.//style|.//noscript|.//nav|.//form|.//button'):
        n.drop_tree()
    return e
def text(e):
    e=clean(e)
    for n in e.iter():
        if n.tag in ('p','div','section','h1','h2','h3','li','br','blockquote','time'):
            n.tail='\n'+(n.tail or '')
    return '\n'.join(s for line in e.text_content().splitlines() if (s:=re.sub(r'\s+',' ',line).strip()))
if sys.argv[1]=='prepare':
    manifest=[]; resources=[]
    for r in items:
        id=r['item_id']; old=id.startswith('ME-'); d=ROOT/'Data/source_archive'/r['race_id']/id
        d.mkdir(parents=True,exist_ok=True)
        source=d/'original.html' if old else d/'capture-2026-11-12.html'
        if not old: shutil.copyfile(TMP/(id+'.html'),source); shutil.copyfile(TMP/(id+'.headers'),d/'response-2026-11-12.headers')
        t=html.fromstring(source.read_bytes())
        for n in t.xpath('//script|//style|//noscript'): n.drop_tree()
        main=t.xpath('//article[contains(@class,"h-entry")]') or t.xpath('//h1/ancestor::div[contains(@class,"-NewsItem")][1]') or t.xpath('//main')
        assert main,id
        body=clean(main[0]); tx=text(body)
        (d/'full-page-text-2026-11-12.txt').write_text('Extracted from HTML captured '+('2026-11-03' if old else '2026-11-12')+'. Scripts/styles removed; navigation and footer retained. Image text not transcribed.\n\n'+text(t)+'\n')
        assert len(tx)>500,(id,len(tx))
        transcript=ROOT/r['transcript_path'] if old else ROOT/'Data/transcripts'/(id+'-2026-11-12.txt')
        if not old:
            transcript.parent.mkdir(parents=True,exist_ok=True)
            transcript.write_text('SOURCE: '+r['source_url']+'\nCAPTURE DATE: 2026-11-12\nSCOPE: Page main/article text; navigation/scripts omitted, whitespace normalized. Image text not transcribed. Linked media are not transcribed.\n\n'+tx+'\n')
        assert transcript.exists()
        # Retain images elsewhere on the page too (including hero art and logos).
        gallery=etree.SubElement(body,'section')
        etree.SubElement(gallery,'h2').text='Other page images (original positions not retained)'
        known={n.get('data-src') or n.get('src') for n in body.xpath('.//img')}
        for n in t.xpath('//img'):
            u=n.get('data-src') or n.get('src')
            if u and u not in known: gallery.append(copy.deepcopy(n)); known.add(u)
        payer=[s.strip() for s in t.xpath('//text()') if 'Paid for by' in s]
        if payer: etree.SubElement(body,'p').text='Page disclaimer: '+' '.join(payer)
        imgs=[]
        for i,n in enumerate(body.xpath('.//img')):
            u=n.get('data-src') or n.get('src')
            if not u or u.startswith('data:'): continue
            u=urljoin(r['source_url'],u); ext=Path(urlparse(u).path).suffix
            if ext.lower() not in ['.png','.jpg','.jpeg','.webp','.svg','.gif']: ext='.img'
            out=d/'images'/('image-'+str(i+1)+ext);out.parent.mkdir(exist_ok=True)
            imgs.append({'url':u,'path':str(out.relative_to(ROOT)),'alt':n.get('alt','')})
            resources.append({'url':u,'path':str(out),'item_id':id})
        links=[]
        for n in body.xpath('.//a[@href]|.//iframe[@src]'):
            u=urljoin(r['source_url'],n.get('href') or n.get('src'))
            links.append({'label':text(n)[:150],'url':u})
        entry={'item_id':id,'source_url':r['source_url'],'archive_path':str(d.relative_to(ROOT)),'html_path':str(source.relative_to(ROOT)),'transcript_path':str(transcript.relative_to(ROOT)),'capture_date':'2026-11-03' if old else '2026-11-12','html_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'transcript_sha256':hashlib.sha256(transcript.read_bytes()).hexdigest(),'text_chars':len(tx),'images':imgs,'links':links}
        (d/'main-extracted-2026-11-12.html').write_text(html.tostring(body,encoding='unicode'))
        manifest.append(entry)
        print(id, len(tx),'characters,',len(imgs),'images', 'first:',tx[:90], 'last:',tx[-100:])
    (TMP/'manifest.json').write_text(json.dumps(manifest,indent=2))
    (TMP/'resources.json').write_text(json.dumps(resources,indent=2))
else:
    manifest=json.loads((TMP/'manifest.json').read_text())
    for r in manifest:
        d=ROOT/r['archive_path']; body=html.fromstring((d/'main-extracted-2026-11-12.html').read_bytes())
        for n in body.xpath('.//img'):
            u=urljoin(r['source_url'],n.get('data-src') or n.get('src') or '')
            a=next((a for a in r['images'] if a['url']==u),None)
            if a:
                f=ROOT/a['path']; a['saved']=f.exists() and f.stat().st_size>0
                if a['saved']:
                    import base64
                    raw=f.read_bytes()
                    mime='image/svg+xml' if b'<svg' in raw[:500] else (mimetypes.guess_type(str(f))[0] or 'image/jpeg')
                    n.set('src','data:'+mime+';base64,'+base64.b64encode(raw).decode())
                    a['sha256']=hashlib.sha256(f.read_bytes()).hexdigest()
            for key in ['srcset','data-src','data-srcset','loading']: n.attrib.pop(key,None)
        for n in body.iter():
            for key in list(n.attrib):
                if key in ['style','class','id'] or key.startswith('on'): del n.attrib[key]
            if n.get('href'): n.set('href',urljoin(r['source_url'],n.get('href')))
        for n in body.xpath('.//iframe'):
            n.tag='a'; n.set('href',urljoin(r['source_url'],n.get('src','')));n.text='Linked video (not bundled)';n.attrib.pop('src',None)
        title=r['item_id']+' — offline reading copy'
        intro=f'<h1>{title}</h1><p>Source: <a href="{r["source_url"]}">{r["source_url"]}</a></p><p>Original captured {r["capture_date"]}. Reading copy generated 2026-11-12. Simplified layout; see original HTML for unchanged page source. Embedded images downloaded November 12. Linked videos/files not bundled.</p><hr>'
        (d/'offline-reading.html').write_text('<!doctype html><html><head><meta charset="utf-8"><title>'+title+'</title><style>body{max-width:950px;margin:40px auto;font:18px/1.55 Arial;padding:20px}img{max-width:100%;height:auto}a{overflow-wrap:anywhere}</style></head><body>'+intro+html.tostring(body,encoding='unicode')+'</body></html>')
        (d/'archive-manifest-2026-11-12.json').write_text(json.dumps(r,indent=2))
        (d/'archive-notes-2026-11-12.md').write_text('# '+r['item_id']+'\n\nOriginal HTML: '+r['html_path']+'\n\nSource capture date: '+r['capture_date']+'\n\nTranscript: '+r['transcript_path']+'\n\nOpen offline-reading.html for a simplified local reading copy. Original HTML remains unchanged and may require network resources for its original styling. Reading copy embeds downloaded main-content images; it does not reproduce CSS backgrounds or transcribe images. Linked videos, Google Drive folders and outbound pages are recorded in the JSON manifest, not part of this archive.\n\nCapture date is not publication date. New captures do not prove the November 4 version. Existing coding and sample eligibility have not changed.\n')
    (ROOT/'Data/source_archive/archive-manifest-2026-11-12.json').write_text(json.dumps(manifest,indent=2))
