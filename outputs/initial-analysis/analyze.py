"""Run with Python 3 and openpyxl. Outputs are written beside this script."""
import csv, re, sys, html, json
from collections import Counter, defaultdict
from pathlib import Path
from datetime import date
from openpyxl import load_workbook
out=Path(__file__).resolve().parent
book=Path(sys.argv[1]) if len(sys.argv)>1 else out.parents[1]/'outputs/maine-initial/Campaign Data.xlsx'
w=load_workbook(book,read_only=True,data_only=True)
def records(name):
    rows=iter(w[name].values); keys=next(rows)
    return [dict(zip(keys,r)) for r in rows if r[0]]
def save(name,rows):
    with (out/name).open('w',newline='',encoding='utf-8-sig') as f:
        writer=csv.DictWriter(f,fieldnames=list(rows[0]));writer.writeheader();writer.writerows(rows)
collection=records('Collection'); coding=records('Coding'); labels=records('Labels')
names={'TJ':'Troy Jackson','SC':'Susan Collins','AE':'Abdul El-Sayed','MR':'Mike Rogers','AGT':'Angela Gonzales-Torres','JG':'Jimmy Gomez'}
focal={'TJ','AE','AGT'}
def affiliation(r):
    token=r['item_id'].split('-')[-2]
    if r['campaign']=='TODO: sign sponsor':return 'Unknown sponsor','Unassigned'
    if token in ('DEB','INT'):return 'Joint debate or interview','Joint'
    if token not in names:raise ValueError('Map campaign for '+r['item_id'])
    return names[token], 'Focal candidates' if token in focal else 'Opponents'
# Reviewed against Collection selection reasons and recorded researcher decisions.
# Add an explicit entry for every newly excluded item. Reasons apply to the reviewed unit.
no_label='No explicit label in reviewed unit'
other={'ME-SEN-SC-005':'Passing mention','CA34-AGT-002':'Media guidance','CA34-JG-001':'Media guidance'}
absence='ME-SEN-TJ-001 ME-SEN-TJ-002 ME-SEN-TJ-003 ME-SEN-TJ-004 ME-SEN-TJ-005 ME-SEN-TJ-006 ME-SEN-SC-001 ME-SEN-SC-002 ME-SEN-SC-003 ME-SEN-SC-006 ME-SEN-SC-007 ME-SEN-DEB-002 MI-SEN-AE-001 MI-SEN-AE-002 MI-SEN-AE-003 MI-SEN-MR-004 CA34-AGT-003 CA34-AGT-004 CA34-AGT-005 CA34-JG-002 CA34-JG-003 CA34-JG-004'.split()
reasons={**dict.fromkeys(absence,no_label),**other}
def latest(item):
    rows=[r for r in coding if r['item_id']==item]
    def rank(r):
        m=re.search(r'-(P|R)(\d+)$',r['coding_id'])
        if not m:raise ValueError('Review coding round '+r['coding_id'])
        return (m[1]=='R',int(m[2]),str(r['coded_date']))
    return max(rows,key=rank)
# Explicit crosswalks keep ambiguous speakers and targets reviewable.
speakers={'Team Collins':'Campaign staff','Rogers campaign (byline Hinson Peed)':'Campaign staff','Angela Gonzales-Torres campaign':'Campaign staff','Mike Rogers':'Candidate','Bryan Posthumus':'Supporter or surrogate','Unnamed supporters as reported by Mike Rogers':'Supporter or surrogate','Gregg Lagerquist':'Moderator or interviewer','Ross Douthat':'Moderator or interviewer'}
targets={'Angela Gonzales-Torres':'Person','Troy Jackson':'Person','Abdul El-Sayed (past political identity)':'Person','El-Sayed rhetoric':'Rhetoric','El-Sayed healthcare plan':'Policy','El-Sayed’s economic and healthcare policies':'Policy','DSA, associated by Rogers with El-Sayed’s AI oversight proposal':'Organization','Political playbook associated with Jackson':'Agenda or politics','El-Sayed-associated politics':'Agenda or politics','Abdul El-Sayed agenda':'Agenda or politics','El-Sayed’s immigration and policing agenda':'Agenda or politics'}
voices={'campaign voice':'Campaign voice','quoted other':'Quoted other','moderator':'Moderator or interviewer','interviewer':'Moderator or interviewer'}
uses={'labeling opponent':'Opponent labeling','self-identification':'Self-identification','quotation or discussion':'Quotation or discussion','question for Troy Jackson':'Identity question','question about past self-identification':'Identity question'}
sources=[];occ=[];counts=defaultdict(Counter);audit=[]
for r in collection:
    item=r['item_id'];camp,side=affiliation(r);status=r['sample_status'];counts[camp][status]+=1
    if status=='excluded':
        audit.append(dict(item=item,campaign=camp,side=side,reason=reasons[item]));continue
    if status!='included':continue
    c=latest(item);src={**r,**c,'campaign_standardized':camp,'source_group':side};sources.append(src)
    matched=[l for l in labels if l['coding_id']==c['coding_id']]
    if c['label_present']=='yes' and not matched:raise ValueError('Missing labels '+item)
    for l in matched:
        occ.append({**l,'item_id':item,'campaign_standardized':camp,'source_group':side,'voice_bin':voices[l['voice']],'speaker_bin':speakers[l['attributed_speaker']],'use_bin':uses[l['label_use']],'target_bin':targets[l['label_target']],'treatment_bin':l['treatment'].strip().capitalize()})
assert len({r['item_id'] for r in sources})==len(sources) and len({r['label_id'] for r in occ})==len(occ)
save('included_sources.csv',sources);save('included_labels.csv',occ)
themes=['affordability','redistribution','government_control','extremism','political_identity']
fields={'voice_bin':'Voice','speaker_bin':'Attributed speaker','use_bin':'Label use','treatment_bin':'Treatment','target_bin':'Label target'}
groups=['All sources','Opponents','Focal candidates']
def subset(rows,g):return [r for r in rows if g==groups[0] or r['source_group']==g]
def chart(title,panels):
    H=125+sum(64+33*len(values) for _,values in panels);svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="780" height="{H}" viewBox="0 0 780 {H}"><rect width="100%" height="100%" fill="white"/><g font-family="Arial,sans-serif" fill="#163446"><text x="24" y="42" font-size="23" font-weight="bold">{html.escape(title)}</text>'];y=60
    for heading,values in panels:
        y+=32;svg.append(f'<text x="24" y="{y}" font-size="17" font-weight="bold">{html.escape(heading)}</text>');y+=15
        for name,n,maximum,color in values:
            y+=30;length=350*n/max(1,maximum);svg.append(f'<text x="24" y="{y}">{html.escape(name)}</text><rect x="255" y="{y-16}" width="{length}" height="18" fill="{color}"/><text x="{265+length}" y="{y}">{n}</text>')
        y+=17
    return ''.join(svg)+'</g></svg>'
figures=[]
for field,title in fields.items():
    cats=sorted({r[field] for r in occ});maximum=max(Counter(r[field] for r in occ).values());panels=[]
    for g in groups:
        rows=subset(occ,g);c=Counter(r[field] for r in rows);panels.append((f'{g} ({len(rows)} label occurrences)',[(k,c[k],maximum,'#397789') for k in cats]))
    filename=field+'.svg';(out/filename).write_text(chart(title,panels));figures.append(filename)
for g in groups:
    rows=subset(sources,g);panels=[]
    for theme in themes:
        c=Counter(str(r[theme]) for r in rows)
        if set(c)-{'0','1','2','TODO','None'}:raise ValueError(c)
        panels.append((theme.replace('_',' ').capitalize(),[(s,n,len(rows),color) for s,n,color in [('Absent',c['0'],'#99a8ab'),('Mention only',c['1'],'#d6a14c'),('Substantive',c['2'],'#367987'),('Unassessed',c['TODO']+c['None'],'#8f779e')]]))
    filename='themes_'+g.replace(' ','_')+'.svg';(out/filename).write_text(chart(f'{g} · theme depth ({len(rows)} sources)',panels));figures.append(filename)
summary={'sources':dict(Counter(r['sample_status'] for r in collection)),'included_label_occurrences':len(occ),'campaign_counts':counts,'no_label_exclusions_by_group':dict(Counter(r['side'] for r in audit if r['reason']==no_label)),'excluded_item_audit':audit}
(out/'counts.json').write_text(json.dumps(summary,indent=2))
page=['<meta charset="utf-8"><title>Initial campaign analysis</title><style>body{max-width:850px;margin:40px auto;font:17px/1.5 Arial;color:#183342}td,th{padding:5px 14px;text-align:left}img{width:100%;max-width:780px}</style><h1>Initial campaign analysis</h1>',f'<p>{len(sources)} included sources contain {len(occ)} coded label occurrences. The campaign comparison uses the affiliation of each source. Joint interviews and debates contribute to the overall charts only.</p><table><tr><th>Campaign or source attribution<th>Included<th>Excluded<th>Labels from included sources']
for camp,c in counts.items():page.append(f'<tr><td>{html.escape(camp)}<td>{c["included"]}<td>{c["excluded"]}<td>{sum(r["campaign_standardized"]==camp for r in occ)}')
page.append('</table><h2>Exclusions for no explicit label</h2><p>'+', '.join(f'{k}: {v}' for k,v in summary['no_label_exclusions_by_group'].items())+'. Counts describe the material reviewed. MR-004 covers Rogers’s own remarks. TJ-003 also focused on campaign organization. The sign has an unknown sponsor.</p>')
page.append('<p>Nonuse can coexist with progressive policy discussion. Establishing that combination requires reviewing each excluded item’s policy content. The material alone cannot establish intentional avoidance.</p>')
for f in figures:page.append(f'<img src="{f}" alt="{f.split(".")[0]}">')
(out/'analysis.html').write_text('\n'.join(page))
print(json.dumps({k:v for k,v in summary.items() if k!='excluded_item_audit'},indent=2))
