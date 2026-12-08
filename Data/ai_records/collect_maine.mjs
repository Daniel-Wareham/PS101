import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {Workbook,SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const wb=await SpreadsheetFile.importXlsx(await FileBlob.load(root+'/outputs/data-template/Campaign Data Template.xlsx'));
const items=JSON.parse(await fs.readFile(root+'/Data/ai_records/maine_sources.json','utf8'));
const dates=['2026-11-03','2026-11-02','2026-11-02','2026-11-02','2026-10-23','2026-10-22'];
const speakers=['Troy Jackson','Troy Jackson; quoted news sources and other speakers','Troy Jackson; campaign manager Hilary Barrett','Campaign spokesperson Blake Kernen; quoted outside ad','Susan Collins; Chief William Nicholas Sr.','Susan Collins; Jay Colbert; Kyle Moser'];
const targets=['Susan Collins; Donald Trump; Maine voters','Susan Collins; Maine voters','Susan Collins; Maine voters','Chuck Schumer; WinSenate; criticism of Susan Collins','Susan Collins; Indian Township community','Susan Collins; firefighters'];
const notes=[
'TODO: approve final inclusion and interpretive coding. Text unit excludes navigation and voting-service pages.',
'TODO: decide whether campaign-curated news excerpts qualify under official-campaign-only rule. Linked full interview not collected. Quoted news wording must not be attributed directly to campaign authors.',
'TODO: judge political identity and affordability coding. Campaign figures conflict internally (1.4m versus 2m contacts); preserve as campaign claims, not verified facts.',
'TODO: distinguish quoted outside-PAC accusations from campaign rebuttal; outside ad is not a separate included item. No independent factual adjudication performed.',
'TODO: judge whether housing appropriations meet redistribution and affordability definitions; do not equate endorsement with ideological identity.',
'TODO: decide text-only versus combined photo/text unit and redistribution coding. Linked photos have not been reviewed; ellipses are present in original release.'
];
const rows=[];const coding=[];const reviews=[];
for(let i=0;i<items.length;i++){
 const [short,url]=items[i],id='ME-SEN-'+short,dir='Data/source_archive/ME-SEN/'+id;
 const transcript=await fs.readFile(root+'/Data/transcripts/'+id+'.txt','utf8');
 const title=transcript.split('\n')[2];
 const html=await fs.readFile(root+'/'+dir+'/original.html');
 const sha=crypto.createHash('sha256').update(html).digest('hex');
 await fs.writeFile(root+'/'+dir+'/capture_notes.md',`# ${id}\n\nSource: ${url}\n\nRetrieved: 2026-11-03. Printed publication date: ${dates[i]}. Exact publication time: TODO (not supplied).\n\nOriginal HTML SHA-256: ${sha}\n\nSaved HTML is a page-source capture, not an offline bundle of linked media. page_text.txt is a mechanical extraction including navigation. Data/transcripts/${id}.txt isolates the release body; whitespace normalized, navigation/footer removed. Original wording, typos and campaign ellipses retained. Linked pages, video, photos and outside articles are not included in this textual unit.\n\n${notes[i]}\n\nAccess: successful public HTML download. Jackson's web text-fetch returned cache miss; public browser/direct download worked. No CAPTCHA encountered.\n`);
 rows.push([id,'ME-SEN',short.startsWith('TJ')?'Troy Jackson':'Susan Collins',speakers[i],targets[i],'press release','campaign website',url,'Published on campaign domain; campaign payer disclaimer on page',new Date(dates[i]+'T12:00:00Z'),'TODO','printed date','America/New_York',new Date('2026-11-03T12:00:00Z'),'general','U.S. Senate','Oct 1-Nov 3 2026',title,dir,'Data/transcripts/'+id+'.txt','complete','TODO','','TODO','Batch 1: first three press releases in each campaign news-index order; same-date ties follow page order. Final sample inclusion TODO.',notes[i]+' Capture status complete refers to release text only. Cross-platform duplicate search TODO.']);
 coding.push([id+'-P1',id,'pilot','AI-assisted draft',new Date('2026-11-03T12:00:00Z'),'v0.2','no','TODO','TODO','TODO','TODO','TODO','TODO','TODO','TODO','TODO: user review. No final interpretive codes assigned. No socialist/socialism token found in extracted release body; human assessment and unit-boundary review remain outstanding.']);
 reviews.push([id,url,'TODO',notes[i]]);
}
wb.worksheets.getItem('Collection').getRange('A2:Z7').values=rows;
wb.worksheets.getItem('Coding').getRange('A2:P7').values=coding;
for(const sname of ['Collection','Coding','Labels','Decisions']){const s=wb.worksheets.getItem(sname);const fields=s.getRange(sname==='Collection'?'A1:Z1':sname==='Coding'?'A1:P1':sname==='Labels'?'A1:J1':'A1:I1').values[0]; fields.forEach((f,i)=>{const r=s.getRangeByIndexes(1,i,sname==='Labels'?300:sname==='Coding'?200:100,1); if(['affordability','redistribution','government_control','extremism','political_identity'].includes(f))r.dataValidation={rule:{type:'list',values:['0','1','TODO']}};});}
wb.worksheets.getItem('Collection').getRange('V2:V101').dataValidation={rule:{type:'list',values:['pending','included','supplementary','excluded','duplicate','TODO']}};
wb.worksheets.getItem('Coding').getRange('H2:H201').dataValidation={rule:{type:'list',values:['yes','no','unclear','TODO']}};
const read=wb.worksheets.getItem('Read me');
read.getRange('B2').values=[['Working dataset for three races: CA34, ME-SEN and MI-SEN. Initial Maine batch: six press-release texts, three per campaign. Final sample size TODO.']];
read.getRange('B3').values=[['Review the TODO review sheet, then Collection and Coding. TODO means unresolved; it never means absent or zero.']];
read.getRange('B7').values=[['Themes: 1 = present, 0 = absent, TODO = awaiting judgment. Multiple themes may be 1.']];
read.getRange('B10').values=[['Unknown exact timestamps and uncertain judgments are TODO. Date cells stay blank if unknown; explain TODO in notes.']];
read.getRange('B15').values=[['All three races retained for research, with a potential three-race final report. El-Sayed included under broadened eligibility.']];
read.getRange('B18').values=[['Codebook v0.2: three-race scope and explicit TODO review state, November 3, 2026. Original blank template is historical v0.1.']];
const decisionRows=[
['D001',new Date('2026-11-03'),'eligibility','all','Broader case scope','Study all three races; include El-Sayed under broadened eligibility.','User instruction in this chat. No assertion of socialist self-identification.','v0.2','TODO: total sample size and allocation across six campaigns'],
['D002',new Date('2026-11-03'),'sampling','ME-SEN batch 1','Small initial collection','Three most recent listed press releases per campaign, archive order for tied dates; not selected by ideological terms.','Official news indexes. Exclude standalone third-party op-eds/letters from this batch.','v0.2','TODO: final sampling plan; six records are not representative frequency evidence'],
['D003',new Date('2026-11-03'),'codebook','all','User review of uncertainty','Enter TODO for unresolved values; no analysis records finalized.','User requested manual judgments later.','v0.2','TODO: complete 10-item pilot before finalizing codebook'],
['D004',new Date('2026-11-03'),'sampling','ME-SEN-TJ-002; ME-SEN-SC-003','Mixed media and reprinted excerpts','Textual release captured; eligibility or unit boundary remains TODO.','See capture notes and TODO review sheet.','v0.2','TODO: determine whether to collect linked media'],
['D005',new Date('2026-11-03'),'AI assistance','ME-SEN batch 1','Research assistance record','AI located pages, archived HTML, extracted release texts, drafted provenance and TODO records.','Scripts and source manifest retained in Data/ai_records.','v0.2','No final interpretation assigned']];
wb.worksheets.getItem('Decisions').getRange('A2:I6').values=decisionRows;
const cb=wb.worksheets.getItem('Codebook');const vals=cb.getRange('A2:D62').values;for(const row of vals){if(row[1]==='race_id')row[2]='Three research cases: CA34, ME-SEN and MI-SEN.';if(row[1]==='codebook_version')row[2]='v0.2 adds three-race scope and TODO. Revise after pilot.';if(['sample_status','label_present'].includes(row[1]))row[3]+='; TODO';if(['affordability','redistribution','government_control','extremism','political_identity'].includes(row[1]))row[2]+=' Use 0 for absent and TODO for unresolved.';}cb.getRange('A2:D62').values=vals;
const review=wb.worksheets.add('TODO review');review.showGridLines=false;
review.getRange('A1:D1').values=[['Item / issue','Source URL','Status','Judgment needed']];review.getRange('A2:D7').values=reviews;
review.getRange('A8:D9').values=[['All races','User scope change','TODO','Set final total sample size and allocation across three races / six campaigns. Previous 30–50 target was for two races.'],['Batch scope','Both campaign news indexes','TODO','Confirm sampling plan and whether press-release text is the unit when linked photos or interviews exist.']];
review.tables.add('A1:D9',true,'TodoReview');review.getRange('A1:D9').format={font:{name:'Arial',size:11},wrapText:true,verticalAlignment:'center',rowHeight:85};review.getRange('A1:D1').format={fill:'#173D50',font:{bold:true,color:'#FFFFFF'},rowHeight:30};review.getRange('A:A').format.columnWidth=23;review.getRange('B:B').format.columnWidth=45;review.getRange('C:C').format.columnWidth=12;review.getRange('D:D').format.columnWidth=85;review.freezePanes.freezeRows(1);
for(const [name,range,height] of [['Collection','A2:Z7',150],['Coding','A2:P7',130],['Decisions','A2:I6',150]]){const s=wb.worksheets.getItem(name);s.getRange(range).format.rowHeight=height;s.getRange(range).format.verticalAlignment='center';}
wb.worksheets.getItem('Collection').getRange('H:H').format.columnWidth=55;
wb.worksheets.getItem('Collection').getRange('R:Z').format.columnWidth=50;
wb.worksheets.getItem('Coding').getRange('P:P').format.columnWidth=55;
wb.worksheets.getItem('Decisions').getRange('E:I').format.columnWidth=45;
wb.recalculate();
const dest=root+'/outputs/maine-initial';await fs.mkdir(dest,{recursive:true});
for(const name of ['Read me','Collection','Coding','Labels','Decisions','Codebook','TODO review']){const p=await wb.render({sheetName:name,range:name==='TODO review'?'A1:D4':name==='Read me'?'A1:B7':name==='Codebook'?'A1:D5':name==='Coding'?'G1:P4':'A1:F4',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/maine-'+name.replaceAll(' ','_')+'.png',new Uint8Array(await p.arrayBuffer()));}
await(await SpreadsheetFile.exportXlsx(wb)).save(dest+'/Campaign Data.xlsx');
await fs.mkdir(root+'/Data/exports/2026-11-03',{recursive:true});
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
for(const [name,values,headers] of [['Collection',rows,wb.worksheets.getItem('Collection').getRange('A1:Z1').values[0]],['Coding',coding,wb.worksheets.getItem('Coding').getRange('A1:P1').values[0]],['Decisions',decisionRows,wb.worksheets.getItem('Decisions').getRange('A1:I1').values[0]]])await fs.writeFile(root+'/Data/exports/2026-11-03/'+name+'.csv',[headers,...values].map(r=>r.map(v=>csv(v instanceof Date?v.toISOString().slice(0,10):v)).join(',')).join('\n')+'\n');
await fs.copyFile('/private/tmp/ps101-template-build/collect.mjs',root+'/Data/ai_records/collect_maine.mjs');
console.log('Saved six collection rows, six TODO coding rows and eight review issues.');
