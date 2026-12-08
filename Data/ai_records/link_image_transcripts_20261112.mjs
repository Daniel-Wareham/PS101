import fs from 'node:fs/promises';
import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const p=root+'/outputs/maine-initial/Campaign Data.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(p));
const s=w.worksheets.getItem('Collection');
const ids=['MI-SEN-MR-002','MI-SEN-MR-003','MI-SEN-MR-004','CA34-AGT-001'];
const before=await w.render({sheetName:'Collection',range:'S26:U26',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/transcript-before.png',new Uint8Array(await before.arrayBuffer()));
if(process.argv[2]==='preview'){console.log('Preview saved');process.exit(0);}
for(const id of ids){
 const row=s.getRange('A1:A101').values.flat().indexOf(id)+1;if(row<2)throw Error(id);
 const body='Data/transcripts/'+id+'-2026-11-12.txt';
 const images='Data/transcripts/'+id+'-images-user-2026-11-12.txt';
 const combined='Data/transcripts/'+id+'-combined-2026-11-12.txt';
 const a=await fs.readFile(root+'/'+body,'utf8'),b=await fs.readFile(root+'/'+images,'utf8');
 await fs.writeFile(root+'/'+combined,'COMBINED TRANSCRIPT / REVIEW PACKET\nItem: '+id+'\nPrepared: 2026-11-12\nPart 1 is the webpage text extraction. Part 2 is the researcher-supplied image transcription or exclusion. Original component files remain unchanged. Linked video speech is not transcribed.\n\n=== PART 1: WEBPAGE TEXT ===\nSource file: '+body+'\n\n'+a+'\n\n=== PART 2: RESEARCHER IMAGE REVIEW ===\nSource file: '+images+'\n\n'+b);
 s.getRange('T'+row).values=[[combined]];
 s.getRange('Z'+row).values=[[String(s.getRange('Z'+row).values[0][0]||'')+' Image review update 2026-11-12: transcript_path now references a combined webpage + researcher image-review packet. Original text and image-review files retained. Logos/portraits excluded as directed. Linked video speech remains TODO.']];
}
w.recalculate();
const after=await w.render({sheetName:'Collection',range:'S26:U26',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/transcript-after.png',new Uint8Array(await after.arrayBuffer()));
await(await SpreadsheetFile.exportXlsx(w)).save(p);
const q=x=>'"'+String(x instanceof Date?x.toISOString().slice(0,10):x??'').replaceAll('"','""')+'"';
await fs.writeFile(root+'/Data/exports/2026-11-12-archive/Collection.csv',s.getRange('A1:Z34').values.map(r=>r.map(q).join(',')).join('\n')+'\n');
await fs.appendFile(root+'/Data/Archive Review 2026-11-12.md','\n## Combined transcript packets\n\nCollection.transcript_path now points to combined webpage-text and researcher image-review packets for these four items. Separate original components and their checksums remain unchanged. Paths in Collection are project-relative text references, not Excel hyperlink formulas.\n\n'+ids.map(id=>'- ['+id+'](../Data/transcripts/'+id+'-combined-2026-11-12.txt)').join('\n')+'\n');
await fs.copyFile('/private/tmp/ps101-template-build/link-image-transcripts.mjs',root+'/Data/ai_records/link_image_transcripts_20261112.mjs');
console.log('Four combined packets saved and referenced in Collection.transcript_path.');
