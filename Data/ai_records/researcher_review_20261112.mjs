import fs from 'node:fs/promises';
import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const path=root+'/outputs/maine-initial/Campaign Data.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(path));
const c=w.worksheets.getItem('Collection'),co=w.worksheets.getItem('Coding');
const b=await w.render({sheetName:'Coding',range:'H37:M39',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/review-before.png',new Uint8Array(await b.arrayBuffer()));
if(process.argv[2]==='preview')process.exit(0);
const dir=root+'/Data/exports/2026-11-12-researcher-review';await fs.mkdir(dir,{recursive:true});
const q=x=>'"'+String(x instanceof Date?x.toISOString().slice(0,10):x??'').replaceAll('"','""')+'"';
const csv=s=>s.getUsedRange().values.map(r=>r.map(q).join(',')).join('\n')+'\n';
for(const name of ['Collection','Coding'])await fs.writeFile(dir+'/'+name+'-before.csv',csv(w.worksheets.getItem(name)));
const row=(s,id)=>{const i=s.getRange('A1:A201').values.flat().indexOf(id)+1;if(i<2)throw Error(id);return i;};
const selections=[
 ['CA34-AGT-001','included','Researcher accepts biography for the sample. Theme review recorded separately; unresolved label treatment/final coding remain TODO.'],
 ['CA34-AGT-002','excluded','Researcher excludes this media-facing guidance page as not a campaign message for this analysis.'],
 ['ME-SEN-TJ-001','excluded','Researcher assigns all five themes 0 and excludes this voting-information release from further analysis.'],
 ['ME-SEN-TJ-003','excluded','Researcher excludes campaign-scale roundup because of its organizational focus and lack of socialism mention.']
];
for(const [id,status,reason] of selections){const i=row(c,id);c.getRange('V'+i).values=[[status]];c.getRange('Y'+i).values=[[String(c.getRange('Y'+i).values[0][0]||'')+' Researcher decision 2026-11-12: '+reason]];}
const codes=[['MI-SEN-MR-003-R1',[1,1,'TODO',2,0],'Government-control value was left unspecified by researcher; retain TODO. Sample inclusion not decided in this message.'],['ME-SEN-TJ-001-R1',[0,0,0,0,0],'All five themes absent per researcher. label_present remains no. Source excluded.'],['ME-SEN-TJ-003-R1',[1,0,0,0,2],'Affordability mentioned only; political identity substantive; other three themes absent. label_present remains no. Source excluded.']];
for(const [id,values,note] of codes){const i=row(co,id);co.getRange('I'+i+':M'+i).values=[values];co.getRange('D'+i+':E'+i).values=[['Daniel Wareham (theme review)',new Date('2026-11-12T12:00:00Z')]];co.getRange('P'+i).values=[['Researcher review 2026-11-12 supersedes prior theme codes: '+values.join(', ')+'. '+note+' Previous coding and rationale preserved in Data/exports/2026-11-12-researcher-review/Coding-before.csv.']];}
const dr=w.worksheets.getItem('Decisions');let last=0;dr.getRange('A1:A101').values.forEach((r,i)=>{if(r[0])last=i+1;});
dr.getRange('A'+(last+1)+':I'+(last+2)).values=[
 ['D-20261112-SAMPLE',new Date('2026-11-12T12:00:00Z'),'eligibility',selections.map(r=>r[0]).join('; '),'Researcher sample decisions','Include CA34-AGT-001; exclude CA34-AGT-002, ME-SEN-TJ-001 and ME-SEN-TJ-003. Keep all source/coding records.','Explicit researcher instructions. Exclusions are item-specific, not a universal rule that every no-label item must be excluded. Label-based selection cannot estimate campaign-wide label prevalence.','v0.4','Final common sampling rule and label treatment still require review.'],
 ['D-20261112-THEMES',new Date('2026-11-12T12:00:00Z'),'disagreement',codes.map(r=>r[0]).join('; '),'Researcher theme judgments','Apply researcher values to R1; preserve before-snapshot. Unspecified MI government_control remains TODO.','User explicitly supplied judgments; no independent recoding inferred. Label-present fields and final-analysis flags unchanged.','v0.4','MI-SEN-MR-003 government_control unresolved.']
];
const lead=w.worksheets.getItem('Access and leads');let lr=0;lead.getRange('A1:A201').values.forEach((r,i)=>{if(r[0])lr=i+1;});
lead.getRange('A'+(lr+1)+':F'+(lr+1)).values=[['ME-L-20261112-JACKSON','Campaign press-release archive','https://www.jacksonformaine.com/news','Previously accessible; not rechecked this turn','TODO','Researcher notes substantial press-release archive. Future search: socialism/socialist/democratic socialist and related framing; inspect exact speaker/context. Targeted label discovery does not support campaign-wide frequency estimates.']];
const review=w.worksheets.getItem('TODO review');const rv=review.getRange('A1:D101').values;
for(let i=0;i<rv.length;i++){const id=rv[i][0];const sel=selections.find(x=>id===x[0]||id===x[0]+'-R1');if(sel&&sel[1]==='excluded')review.getRange('C'+(i+1)+':D'+(i+1)).values=[['excluded','Researcher excluded source 2026-11-12. '+sel[2]+' Archive retained; no further coding required unless reopened.']];else if(id==='MI-SEN-MR-003-R1')review.getRange('D'+(i+1)).values=[['Researcher theme review applied: 1,1,TODO,2,0. Government control, final inclusion and other unresolved decisions remain TODO.']];}
for(const [s,r] of [[dr,'A'+(last+1)+':I'+(last+2)],[lead,'A'+(lr+1)+':F'+(lr+1)]]){s.getRange(r).format.wrapText=true;s.getRange(r).format.rowHeight=160;}
w.recalculate();
for(const [id,v] of codes)if(JSON.stringify(co.getRange('I'+row(co,id)+':M'+row(co,id)).values[0])!==JSON.stringify(v))throw Error(id);
const after=await w.render({sheetName:'Coding',range:'H37:M39',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/review-after.png',new Uint8Array(await after.arrayBuffer()));
await(await SpreadsheetFile.exportXlsx(w)).save(path);
for(const name of ['Collection','Coding','Decisions','Access and leads','TODO review'])await fs.writeFile(dir+'/'+name+'.csv',csv(w.worksheets.getItem(name)));
await fs.copyFile('/private/tmp/ps101-template-build/researcher-review.mjs',root+'/Data/ai_records/researcher_review_20261112.mjs');
console.log('4 sample statuses, 3 theme rows, decision log and Jackson search lead updated.');
