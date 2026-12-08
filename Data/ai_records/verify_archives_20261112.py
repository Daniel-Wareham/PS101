import json,re,hashlib,shutil
from pathlib import Path
from lxml import html
ROOT=Path('/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101')
m=json.loads((ROOT/'Data/source_archive/archive-manifest-2026-11-12.json').read_text())
norm=lambda s:re.sub(r'\W+','',s).lower()
lines=['# Archives for the 11 provisionally coded items','', 'Audit completed November 12, 2026. All 11 are webpages/press releases, not standalone social posts. Five original Maine HTML captures and transcripts from November 3 were retained and checked. Six full HTML captures and transcripts were added November 12. Prior notes and coding remain unchanged.','', 'Open the **reading copy** for a simple offline view with downloaded images, or the original HTML for unchanged source markup. The original HTML contains remote style/script references; the reading copy is a derived layout, not a screenshot. Full-page extracted text is also available inside each archive folder.','', '| Item | Original capture | Reading copy | Transcript |','|---|---|---|---|']
for r in m:
    original=ROOT/r['html_path']; trans=ROOT/r['transcript_path']; d=ROOT/r['archive_path']
    assert original.exists() and trans.exists()
    assert hashlib.sha256(original.read_bytes()).hexdigest()==r['html_sha256']
    assert hashlib.sha256(trans.read_bytes()).hexdigest()==r['transcript_sha256']
    t=html.fromstring(original.read_bytes())
    for n in t.xpath('//script|//style|//noscript'): n.drop_tree()
    txt=norm(t.text_content())
    missing=[x for x in trans.read_text().splitlines() if len(x)>40 and not x.startswith(('SOURCE:','CAPTURE DATE:','SCOPE:')) and norm(x) not in txt]
    assert not missing,(r['item_id'],missing)
    for a in r['images']:
        assert a['saved'] and (ROOT/a['path']).exists()
    reading=html.fromstring((d/'offline-reading.html').read_bytes())
    assert all(n.get('src','').startswith('data:') for n in reading.xpath('//img'))
    def link(p):return '../'+p
    lines.append(f'| {r["item_id"]} | [{r["capture_date"]}]({link(r["html_path"])}) | [Open]({link(r["archive_path"]+"/offline-reading.html")}) | [Text]({link(r["transcript_path"])}) |')
lines += ['', '## Image review', '', 'Image text has not been transcribed. The main substantive images to inspect are:', '']
for id in ['MI-SEN-MR-002','MI-SEN-MR-003','MI-SEN-MR-004','CA34-AGT-001']:
    r=next(r for r in m if r['item_id']==id)
    imgs=[a for a in r['images'] if ('memberAccountAvatars' not in a['url']) and ('logo' not in a['alt'].lower())]
    lines.append('- **'+id+'**: '+', '.join('[Image '+str(i+1)+'](../'+a['path']+')' for i,a in enumerate(imgs))+'. Some page branding may also appear; only transcribe substantive message text.')
lines += ['', '## Limits and remaining linked material', '', 'All page-source HTML and main text are saved. Embedded image files were retrieved November 12, including images referenced by older Maine HTML. External videos, linked articles, still/B-roll folders and Collins’s linked firefighter photo folder are not bundled or transcribed. Their URLs are retained in each item’s archive-manifest-2026-11-12.json. CSS-only backgrounds and exact original styling are not reproduced by the reading copies.','', 'The Collection sheet’s complete status means the archived webpage text is complete, not that every linked asset has been captured. sample_status, publication dates, coding and final-analysis flags were not changed. The six new capture dates do not establish what those pages displayed on November 4.','', 'Verification: 11 original HTML files and 11 transcripts exist; checksums match; all substantive transcript lines match their source HTML after whitespace/punctuation normalization; 27 image references are saved from 13 distinct downloads; reading copies use local embedded image data.']
(ROOT/'Data/Archive Review 2026-11-12.md').write_text('\n'.join(lines)+'\n')
shutil.copyfile('/private/tmp/ps101-archive-20261112/archive.py',ROOT/'Data/ai_records/archive_sources_20261112.py')
shutil.copyfile('/private/tmp/ps101-archive-20261112/verify.py',ROOT/'Data/ai_records/verify_archives_20261112.py')
print('11 HTML sources and transcripts verified; 27 image references saved. Review index written.')
