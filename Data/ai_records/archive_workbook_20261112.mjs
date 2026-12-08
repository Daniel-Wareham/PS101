import fs from 'node:fs/promises';
import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const p=root+'/outputs/maine-initial/Campaign Data.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(p));
const s=w.worksheets.getItem('Collection');
const preview=await w.render({sheetName:'Collection',range:'S26:U27',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/archive-before.png',new Uint8Array(await preview.arrayBuffer()));
if(process.argv[2]==='preview'){console.log('Preview saved');process.exit(0);}
const manifest=JSON.parse(await fs.readFile(root+'/Data/source_archive/archive-manifest-2026-11-12.json','utf8'));
const before=w.worksheets.items.map(sh=>({name:sh.name,values:sh.getUsedRange().values,formulas:sh.getUsedRange().formulas}));
for(const r of manifest){
 const i=s.getRange('A1:A101').values.flat().indexOf(r.item_id)+1;if(i<2)throw Error(r.item_id);
 for(const pth of [r.html_path,r.transcript_path])await fs.access(root+'/'+pth);
 s.getRange('S'+i+':U'+i).values=[[r.html_path,r.transcript_path,'complete']];
 if(r.capture_date==='2026-11-12')s.getRange('N'+i).values=[[new Date('2026-11-12T12:00:00Z')]];
 const note=' Archive audit 2026-11-12: full HTML captured '+r.capture_date+'; complete refers to this webpage text, with page images separately saved. Offline copy and manifest in '+r.archive_path+'. Image text, linked videos and external folders not transcribed/bundled. New capture is not proof of November 4 version. Prior notes retained as history.';
 s.getRange('Z'+i).values=[[String(s.getRange('Z'+i).values[0][0]||'')+note]];
}
w.recalculate();
// Only collection preservation fields may change; all coding and user decisions must remain intact.
for(const b of before){const sh=w.worksheets.getItem(b.name);if(b.name!=='Collection'&&JSON.stringify(sh.getUsedRange().values)!==JSON.stringify(b.values))throw Error('Unexpected change '+b.name);}
console.log((await w.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!',options:{useRegex:true,maxResults:10},summary:'Archive edit error scan'})).ndjson);
const after=await w.render({sheetName:'Collection',range:'S26:U27',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/archive-after.png',new Uint8Array(await after.arrayBuffer()));
await(await SpreadsheetFile.exportXlsx(w)).save(p);
const dir=root+'/Data/exports/2026-11-12-archive';await fs.mkdir(dir,{recursive:true});const q=x=>'"'+String(x instanceof Date?x.toISOString().slice(0,10):x??'').replaceAll('"','""')+'"';
await fs.writeFile(dir+'/Collection.csv',s.getRange('A1:Z34').values.map(r=>r.map(q).join(',')).join('\n')+'\n');
await fs.copyFile('/private/tmp/ps101-template-build/archive-workbook.mjs',root+'/Data/ai_records/archive_workbook_20261112.mjs');
console.log('Updated 11 source records. Other sheets unchanged.');
