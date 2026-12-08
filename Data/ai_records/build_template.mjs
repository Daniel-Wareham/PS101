import fs from 'node:fs/promises';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const out=root+'/outputs/data-template';
await fs.mkdir(out,{recursive:true});
const wb=Workbook.create();
const schemas={
Collection:[
['item_id','Stable unique communication ID, e.g. CA34-AGT-001. Never renumber.'],
['race_id','CA34, ME-SEN, or MI-SEN. Final two races remain to be selected.',['CA34','ME-SEN','MI-SEN']],
['campaign','Publishing campaign; use full candidate name.'],
['speaker','Person speaking or author credited within the communication.'],
['message_target','Named person, group, policy, or self. Use none if no target.'],
['source_type','Original communication format.',['social post','website page','press release','advertisement','email','other']],
['platform','Website, Instagram, YouTube, etc.'],
['source_url','Canonical direct item URL, not only an account homepage.'],
['official_evidence','Campaign link or other evidence that the source is campaign-controlled.'],
['publication_date','Actual race-local calendar date. Leave blank if unknown.'],
['published_utc','Exact timestamp if available, as ISO text ending Z. Do not invent a time.'],
['date_basis','Evidence for publication date.',['timestamp','printed date','inferred','undated']],
['race_timezone','America/Los_Angeles for CA34; America/New_York for ME-SEN and MI-SEN.'],
['retrieved_date','Date source was accessed and saved.'],
['campaign_phase','Phase of the original communication.',['primary','general','unclear','not applicable']],
['office_context','Office sought in this item; flag prior-office material explicitly.'],
['window_group','Preferred dates inclusive; earlier 2026 is allowed.',['Oct 1-Nov 3 2026','earlier 2026','undated current','outside 2026']],
['title_or_summary','Brief descriptive title; do not replace source evidence with interpretation.'],
['archive_path','Project-relative folder holding original copies and capture notes.'],
['transcript_path','Project-relative UTF-8 transcription path. Preserve wording and mark omissions.'],
['capture_status','Whether the whole communication was accessible and reviewed.',['complete','caption only','partial','unavailable']],
['sample_status','Only included records count in the final sample.',['pending','included','supplementary','excluded','duplicate']],
['duplicate_of','Canonical item_id for identical content. Blank for unique items.'],
['other_urls','Additional URLs of identical cross-platform versions, separated by newlines.'],
['selection_reason','Inclusion/exclusion reason and sampling rule applied.'],
['collection_notes','Missing frames/audio, uncertain date or attribution, and other limitations.']],
Coding:[
['coding_id','Unique coding record, e.g. CA34-AGT-001-R1.'],
['item_id','Links to Collection.item_id.'],
['round','Keep original coding; add a row for later coding.',['pilot','initial','recode','adjudicated']],
['coder','Name or stable coder initials.'],
['coded_date','Date of coding.'],
['codebook_version','Start with v0.1; revise after pilot and record changes.'],
['analysis_record','Exactly one final coding record per included item may be yes.',['yes','no']],
['label_present','Explicit socialist, socialism, democratic socialist or democratic socialism in reviewed text/audio/visuals. Related terms alone do not qualify.',['yes','no','unclear']],
['affordability','1 if costs of living, prices, wages or household purchasing power are substantively discussed.'],
['redistribution','1 if shifting resources through taxes, transfers, wealth distribution or public provision is substantively discussed.'],
['government_control','1 if state ownership, regulation or government versus market power is substantively discussed.'],
['extremism','1 if radicalism, danger, ideological excess or distance from mainstream politics is asserted.'],
['political_identity','1 if political group membership, ideological identity or belonging is substantively discussed.'],
['other_theme','Describe a substantive theme not covered above; additions require a codebook decision.'],
['evidence_excerpt','Short exact supporting excerpt with page/frame/time reference.'],
['coding_notes','Explain ambiguity and theme evidence; no inferred label based only on policy.']],
Labels:[
['label_id','Unique instance ID, e.g. CA34-AGT-001-R1-L01.'],
['coding_id','Links to Coding.coding_id, keeping each coding round separate.'],
['exact_label','Exact word or phrase used.'],
['label_target','Person, policy, party, group, or self to which label applies.'],
['voice','Whose words are these?',['campaign voice','quoted other','unclear']],
['attributed_speaker','Named speaker for quotation or attribution.'],
['label_use','Function in context.',['self-identification','labeling opponent','policy description','denial or distancing','quotation or discussion','other','unclear']],
['treatment','Evaluation of the label/referent in this instance.',['positive','negative','neutral','mixed','unclear']],
['excerpt_and_location','Short exact excerpt plus caption, page, frame or timestamp.'],
['interpretation_notes','Distinguish quoted sentiment from campaign endorsement.']],
Decisions:[
['decision_id','Stable ID, e.g. D001.'],
['date','Date decision was recorded.'],
['decision_type','Type of methodological decision.',['sampling','eligibility','duplicate','codebook','disagreement','AI assistance','other']],
['affected_ids','Item IDs, coding IDs, or all.'],
['issue','Question or ambiguity being resolved.'],
['decision','Rule or resolution adopted.'],
['rationale_and_evidence','Why, with source or file reference where relevant.'],
['codebook_version','Version resulting from the decision, if applicable.'],
['recoding_required','Identify affected earlier records and whether recoding is complete.']]
};
const instructions=[
['Purpose','Blank collection and coding template for 30–50 unique official campaign communications across two races.'],
['Start','Select the two races and common analytical window. Log sampling rules in Decisions before collection.'],
['Collect','One row per communication in Collection. Keep pending, excluded and duplicate records for an audit trail.'],
['Archive','Save originals in Data/source_archive/<race_id>/<item_id>/. Record project-relative paths.'],
['Code','Pilot 10 items. Record one row per item per coding round in Coding; add linked rows in Labels when labels occur.'],
['Themes','Use numeric 1 = present and 0 = absent after full review. Blank = not coded or not assessable; explain in notes. Multiple themes may be 1.'],
['Labels','One row per distinct label use/target/treatment in a communication. Repetitions with identical function can be grouped with locations.'],
['Treatment','Positive endorses or praises; negative attacks or stigmatizes; neutral describes without evaluation; mixed combines both; unclear lacks enough context.'],
['Missing data','Leave unknown dates blank and explain date_basis. Use unclear for uncertain categorical codes. Never equate missing with absent.'],
['Quality check','Recode a subset later without overwriting earlier coding. Keep one analysis_record=yes per included item after resolving disagreements.'],
['Counting','Count unique included item IDs, not label rows, duplicates or coding rounds. Report denominators and missing codes for each comparison.'],
['Scope','Official campaign communications only. Exclude legislative offices, outside groups, party committees and comments.'],
['Dates','Prefer Oct 1–Nov 3, 2026; earlier 2026 permitted. Undated pages are supplementary. Older cycles are background only.'],
['Cases','CA34: Gonzales-Torres/Gomez; ME-SEN: Jackson/Collins; MI-SEN: El-Sayed/Rogers. Shortlist is not final case selection.'],
['Eligibility','El-Sayed is an opponent-label comparison case; this template does not assert that he identifies as socialist.'],
['Archive integrity','Keep original files unchanged. Put transcripts and analytic excerpts in separate files; record edits or omissions.'],
['Versioning','Template codebook v0.1, November 3, 2026. See Data Storage Guide.md for field definitions and storage conventions.'],
['Capacity','100 collection rows, 200 coding rows, 300 label rows and 100 decision rows are prepared. Add table rows as needed. Blank rows are not observations.']
];
function col(n){let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;}
function sheetTable(name,headers,rows,count){const s=wb.worksheets.add(name);const last=col(headers.length-1);s.showGridLines=false;s.getRange(`A1:${last}${count}`).format.font={name:'Arial',size:11};s.getRange(`A1:${last}1`).values=[headers];if(rows.length)s.getRange(`A2:${last}${rows.length+1}`).values=rows;s.getRange(`A1:${last}${count}`).format.columnWidth=24;s.getRange(`A1:${last}${count}`).format.rowHeight=30;s.getRange(`A1:${last}${count}`).format.wrapText=true;s.tables.add(`A1:${last}${count}`,true,name.replaceAll(' ','')+'Table');s.getRange(`A1:${last}1`).format={fill:'#173D50',font:{name:'Arial',size:11,bold:true,color:'#FFFFFF'},rowHeight:42,wrapText:true};s.freezePanes.freezeRows(1);return s;}
const guide=sheetTable('Read me',['Topic','Instructions'],instructions,instructions.length+1);guide.getRange('A:A').format.columnWidth=22;guide.getRange('B:B').format.columnWidth=100;guide.getRange('A2:B19').format.rowHeight=48;
for(const [name,fields] of Object.entries(schemas)){const count={Collection:101,Coding:201,Labels:301,Decisions:101}[name];const s=sheetTable(name,fields.map(f=>f[0]),[],count);s.getRange(`A2:${col(fields.length-1)}${count}`).format.fill='#FFF9E9';s.freezePanes.freezeColumns(name==='Read me'?0:2);fields.forEach((f,i)=>{const r=s.getRange(`${col(i)}2:${col(i)}${count}`);if(f[2])r.dataValidation={rule:{type:'list',values:f[2]}};if(['publication_date','retrieved_date','coded_date','date'].includes(f[0]))r.setNumberFormat('yyyy-mm-dd');if(['affordability','redistribution','government_control','extremism','political_identity'].includes(f[0]))s.dataValidations.add({range:`${col(i)}2:${col(i)}${count}`,rule:{type:'whole',operator:'between',formula1:0,formula2:1}});});}
const defs=Object.entries(schemas).flatMap(([s,fields])=>fields.map(f=>[s,f[0],f[1],f[2]?.join('; ')||'']));const dict=sheetTable('Codebook',['Sheet','Field','Definition / entry rule','Allowed categories'],defs,defs.length+1);dict.getRange('C:C').format.columnWidth=85;dict.getRange('D:D').format.columnWidth=55;dict.getRange(`A2:D${defs.length+1}`).format.rowHeight=48;
wb.recalculate();
console.log((await wb.inspect({kind:'sheet,table',maxChars:2500,tableMaxRows:2,tableMaxCols:4})).ndjson);
for(const name of ['Read me',...Object.keys(schemas),'Codebook']){const p=await wb.render({sheetName:name,range:name==='Read me'?'A1:B7':name==='Codebook'?'A1:D7':'A1:F7',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/'+name.replaceAll(' ','_')+'.png',new Uint8Array(await p.arrayBuffer()));}
await (await SpreadsheetFile.exportXlsx(wb)).save(out+'/Campaign Data Template.xlsx');
const md=`# Data storage and coding guide\n\nVersion 0.1 — November 3, 2026. Definitions are provisional until the 10-item pilot.\n\nThe blank workbook is [Campaign Data Template.xlsx](outputs/data-template/Campaign%20Data%20Template.xlsx). Save a working copy as Data/Campaign Data.xlsx. Its Codebook sheet contains the field dictionary below. No campaign observations have been entered.\n\n## Workflow\n\n${instructions.map(([k,v])=>'- **'+k+':** '+v).join('\n')}\n\n## Folder and file conventions\n\n\`\`\`text\nData/\n  Campaign Data.xlsx                 # working collection and coding workbook\n  source_archive/<race_id>/<item_id>/\n    original_01.pdf                  # original capture; keep actual extension\n    original_02.png                  # additional carousel image, if needed\n    capture_notes.md                # URLs, retrieval time, date evidence, missing parts\n  transcripts/<item_id>.txt          # verbatim text with page/frame/time markers\n  exports/YYYY-MM-DD/                # UTF-8 CSV exports of each populated table\n  ai_records/                       # prompts, session summaries and generated code\n\`\`\`\n\nUse campaign IDs AGT (Angela Gonzales-Torres), JG (Jimmy Gomez), TJ (Troy Jackson), SC (Susan Collins), AE (Abdul El-Sayed), MR (Mike Rogers). Example ID CA34-AGT-001 illustrates the format only. IDs do not encode ideological classification. Do not rename IDs when dates or coding change.\n\nOne social post includes its caption and attached images/video. Record caption-only access as incomplete and do not code unseen material as absent. Identical cross-platform content counts once; retain the other URLs. Substantively altered content gets a new item ID with its relationship explained.\n\nUse a common window and an explicit selection procedure across the chosen campaigns. Log searches and source gaps in Decisions, including searches that yield no items. Separate primary, prior-office and undated material in analysis. Record who is left outside a two-campaign comparison.\n\nFor label frequency, use final coding records for unique included communications with assessable label status; report unclear/missing separately. Theme percentages use assessable records for each theme. Label-instance treatment counts have a different denominator and must be identified as such. Do not infer exposure or persuasion from these counts.\n\nBefore analysis check unique IDs, valid references between sheets, duplicate links, complete required provenance, exactly one final coding record per included item, and consistency between label_present and the Labels sheet. Review all blanks in final coding.\n\nGit can preserve workbook versions, but CSV exports allow readable row-level diffs. Export only populated table records, preserve headers and UTF-8 text, and commit the working workbook, exports, codebook changes and decision log together at milestones. Keep the blank template unchanged.\n\n## Field dictionary\n\n${Object.entries(schemas).map(([s,f])=>'### '+s+'\n\n| Field | Definition | Allowed categories |\n| --- | --- | --- |\n'+f.map(x=>'| '+x[0]+' | '+x[1]+' | '+(x[2]?.join('; ')||'Free entry; see definition')+' |').join('\n')).join('\n\n')}\n\n## AI record\n\nThis template and provisional coding definitions were drafted with AI assistance from Project Plan.md and the current shortlist decisions. No campaign content was coded. Builder retained in Data/ai_records/build_template.mjs.\n`;
await fs.writeFile(root+'/Data Storage Guide.md',md);
for(const folder of ['source_archive','transcripts','exports','ai_records'])await fs.mkdir(root+'/Data/'+folder,{recursive:true});
await fs.copyFile('/private/tmp/ps101-template-build/build.mjs',root+'/Data/ai_records/build_template.mjs');
