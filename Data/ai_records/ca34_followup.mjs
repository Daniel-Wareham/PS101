import fs from 'node:fs/promises';
import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const p=root+'/outputs/maine-initial/Campaign Data.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(p));
const s=w.worksheets.getItem('Access and leads');
if(s.getRange('A1:A101').values.flat().includes('CA34-L018'))throw Error('Duplicate');
const leads=[
['CA34-L018','Candidate speech in outside-group report','https://democraticleft.dsausa.org/2026/10/22/angela-gonzales-torres-hopes-to-bring-international-solidarity-to-the-u-s-house/','Primary publisher article accessible','TODO','Oct 22 Adam Kaiser report quotes candidate on anti-war policy and domestic services. Socialist wording in surrounding article/other speakers must not be assigned to her. Event date conflict: article says Friday Oct 17; DSA-LA calendar and national newsletter specify Oct 16. Original recording and final inclusion TODO.'],
['CA34-L019','Outside-group event','https://dsa-la.org/event/peace-as-policy-socialist-internationalism-in-the-next-us-congress/','Public event listing; members-only call','TODO','Organizer lists October 16, 2026 4:30–5:30 pm. Socialist Internationalism is event-title wording, not verified candidate utterance. Do not infer she used the term. No registration or member access attempted. Corroborates Oct 16 against conflicting article date.'],
['CA34-L020','Interview / print-material lead','https://prospect.org/2026/09/28/california-house-districts-where-democrats-are-still-fighting-each-other/','Primary publisher article accessible','TODO','Sept 28 report quotes Angela on representation, immigration and local issues. Democratic socialist is journalist description, not in inspected candidate quotations. Reports Gomez franked constituent mail, but no creative retrieved: official-office mail must remain outside campaign sample unless campaign authorship established. Allegations not independently verified.']
];
s.getRange('A42:F44').values=leads;
const additions={
29:' Follow-up: apparent standalone clip https://www.youtube.com/watch?v=H6fM5g4sgIU discovered through mirror https://zolotube.com/watch?v=H6fM5g4sgIU; primary web fetch failed (cache miss). Mirror dates Oct 30. Clip/full episode likely overlap: duplicate review TODO. DSA acronym discussion is not automatically a literal socialist-label occurrence.',
30:' Follow-up: KPFK archive https://archive.kpfk.org/ lists Beneath The Surface on Oct 25 with the same two guests and matching topics. Possible earlier broadcast of Oct 29 Jacobin episode; audio equivalence TODO. Do not count both as unique communications without comparison.',
31:' Follow-up: CA-34 section explicitly states local and national DSA endorsement, written by DSA Los Angeles. This verifies organizational attribution, not an additional campaign self-label.'
};
for(const [row,note] of Object.entries(additions))s.getRange('F'+row).values=[[s.getRange('F'+row).values[0][0]+note]];
const f=s.getRange('A42:F44').format;f.wrapText=true;f.rowHeight=170;f.verticalAlignment='center';
w.recalculate();
const b=await w.render({sheetName:'Access and leads',range:'A42:F44',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/ca34-followup.png',new Uint8Array(await b.arrayBuffer()));
await(await SpreadsheetFile.exportXlsx(w)).save(p);
const q=x=>'"'+String(x??'').replaceAll('"','""')+'"';
await fs.writeFile(root+'/Data/exports/2026-11-04-ca34/Access and leads.csv',s.getRange('A1:F44').values.map(r=>r.map(q).join(',')).join('\n')+'\n');
const note='\n\n## Short follow-up — November 4, 2026\n\nAdded three leads (CA34-L018–020), clarified three existing leads, and retained 33 collected source records. No new confirmed candidate socialist-label occurrence was added.\n\n'+leads.map(r=>'- **'+r[0]+'** [Source]('+r[2]+'). '+r[5]).join('\n\n')+'\n\nThe [DSA-LA event calendar](https://dsa-la.org/event/peace-as-policy-socialist-internationalism-in-the-next-us-congress/) and [national newsletter](https://www.dsausa.org/news/oct2026_npc_newsletter/) independently give October 16 for Peace as Policy; the October 22 article calls the event Friday October 17. Preserve this conflict rather than silently converting the article date into an event date. Event-title socialist wording and other speakers’ words are not candidate self-identification.\n\nThe [KPFK archive](https://archive.kpfk.org/) lists Beneath The Surface on October 25 with Angela and Tanya Vyhovsky, matching the [October 29 Jacobin episode](https://podcasts.apple.com/ca/podcast/jacobin-radio-democratic-socialism-in-la-w-angela-gonzales/id791564318?i=1000798703938). Possible rebroadcast; audio comparison remains TODO.\n\nThe Breaking Points [standalone clip lead](https://www.youtube.com/watch?v=H6fM5g4sgIU) may duplicate the previously logged October 30 podcast. Primary web fetch failed with a cache miss; the title/date came from a [mirror](https://zolotube.com/watch?v=H6fM5g4sgIU). Do not count DSA acronym references as literal socialist wording without a defined coding rule.\n';
await fs.appendFile(root+'/Data/CA34 Search.md',note);
await fs.writeFile(root+'/Data/source_archive/CA34/search-2026-11-04/followup-notes.md',note);
await fs.copyFile('/private/tmp/ps101-template-build/ca34-followup.mjs',root+'/Data/ai_records/ca34_followup.mjs');
console.log('Added 3 leads; updated 3 attribution/duplicate notes.');
