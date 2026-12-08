import fs from 'node:fs/promises';
import path from 'node:path';
import {Presentation,PresentationFile} from '@oai/artifact-tool';
import {finalizePresentation} from '/Users/danielwareham/.codex/plugins/cache/openai-primary-runtime/presentations/26.1112.11217/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const build=root+'/.progress-deck-build';
const skill='/Users/danielwareham/.codex/plugins/cache/openai-primary-runtime/presentations/26.1112.11217/skills/presentations';
const p=Presentation.create({slideSize:{width:1280,height:720}});
const ink='#162D3D',muted='#50616D',accent='#A34335',paper='#FAF8F3';
function text(s,txt,x,y,width,height,size=28,color=ink,bold=false){let t=s.shapes.add({geometry:'textbox',position:{left:x,top:y,width,height},fill:'none',line:{fill:'none',width:0}});t.text=txt;t.text.style={fontFamily:'Arial',fontSize:size,color,bold};return t;}
function slide(title,notes){let s=p.slides.add();s.background.fill=paper;text(s,title,72,55,1130,95,44,ink,true);text(s,String(p.slides.items.length).padStart(2,'0'),1160,660,50,25,17,muted);s.speakerNotes.text=notes;return s;}
function section(s,y,label,body){text(s,label,72,y,305,70,29,accent,true);text(s,body,405,y,795,100,28,ink);}
let s=slide('Socialist labels in\n2026 campaign messaging','Progress update as of November 12, 2026. Source: Project Plan.md. Researcher: Daniel Wareham, PS101. This deck summarizes work in progress, not final findings.');
// Cover title needs a larger frame than a normal slide title.
s.shapes.items[0].position={left:72,top:150,width:1130,height:180};s.shapes.items[0].text.style={fontFamily:'Arial',fontSize:62,color:ink,bold:true};
text(s,'Research progress and completion plan',72,380,1100,60,34,accent);
text(s,'Daniel Wareham\nPS101  •  November 12, 2026',72,530,900,90,24,muted);
s=slide('Research question and cases','Source: Project Plan.md; Candidate Availability Audit.md. Cases retained by researcher. El-Sayed is an authorized opponent-label comparison case, not an assertion of socialist self-identification.');
text(s,'How do candidates and opponents use the “socialist” label?',72,165,1130,70,34,accent,true);
section(s,270,'California, CA-34','Angela Gonzales-Torres and Jimmy Gomez');
section(s,365,'Maine Senate','Troy Jackson and Susan Collins');
section(s,460,'Michigan Senate','Abdul El-Sayed and Mike Rogers');
text(s,'Comparative content analysis of official campaign messages and candidate speech.',72,590,1130,60,25,muted);
s=slide('Collection and preservation','Sources: outputs/maine-initial/Campaign Data.xlsx, read-only snapshot November 12, 2026; Data/Archive Review 2026-11-12.md. Collection: 33 unique items, Maine 15, Michigan 9, California 9. Coding: 33 pilot + 11 initial rows, not 44 distinct items. Access and leads: 44 entries. Archive completion applies to the 11 provisionally coded webpages; outbound videos/folders remain separate.');
section(s,175,'33 source records','15 Maine, 9 Michigan, 9 California\nWebpages, social posts, interviews and other materials');
section(s,315,'11 initial-coded items','All 11 now have full HTML and text transcripts.\nOffline copies preserve downloaded page images.');
section(s,455,'44 search leads','Additional sources and access gaps remain separate.\nThe researcher supplied image text and exclusions.');
text(s,'Collection totals describe discovery work, not a balanced final sample.',72,605,1120,40,24,muted);
s=slide('Coding now separates mention from discussion','Sources: Campaign Data.xlsx, Codebook v0.4 and Decisions; Data Storage Guide.md. Five themes: affordability, redistribution, government control, extremism, political identity. Prior substantive-presence 1 values migrated to 2; old zeros and TODOs still need mention-level review.');
text(s,'Theme depth, codebook v0.4',72,175,600,50,32,accent,true);
text(s,'0   Absent\n1   Mentioned only\n2   Substantively discussed\nTODO   Uncertain or unassessed',72,255,600,240,31);
text(s,'Labels record a different question',715,175,480,85,31,accent,true);
text(s,'Exact wording\nSpeaker and target\nSelf-identification, attack or distancing\nPositive, negative or neutral treatment',715,280,480,260,27);
text(s,'A standalone identity label can be present while political-identity depth is only 1.',72,590,1120,65,25,muted);
s=slide('Illustrative observations','Illustrations only, not prevalence findings. Sources: CA34-AGT-001, https://www.angela4congress.com/about; MI-SEN-MR-003, https://rogersforsenate.com/news/rogers-message-to-disenfranchised-democrats-you-have-a-home-here; MI-SEN-MR-004, https://rogersforsenate.com/news/rogers-announces-new-coalition-democrats-for-mike-rogers. Researcher theme review for CA34-AGT-001-R1: affordability 2, redistribution 0, government control 0, extremism 0, political identity 1.');
section(s,175,'Self-identification','Angela’s biography calls her a “democratic socialist.”\nThe researcher codes political identity as mention only.');
section(s,320,'Opponent labeling','A Rogers campaign summary uses “dangerous socialist agenda.”\nThe wording belongs to the campaign, not a direct Rogers quote.');
section(s,465,'Distancing','Quoted supporter Chelsea Rebeck says “I’m not a socialist.”\nThis is a surrogate’s self-disavowal.');
text(s,'Attribution and context matter as much as finding the keyword.',72,610,1120,40,24,muted);
s=slide('The main remaining decisions','Sources: Campaign Data.xlsx, Collection/Decisions/TODO review, November 12 snapshot: 2 included, 3 excluded, 28 TODO; no analysis_record=yes. Explicit exclusions include CA34-AGT-002 media guidance and two Jackson releases. User minor workbook edit respected. Project Plan.md still leaves total sample allocation and final common window TODO.');
section(s,175,'Final sample','Agree on source eligibility, date window and coverage\nacross all six campaigns. Current inclusion remains mostly TODO.');
section(s,315,'Researcher review','Resolve theme depth, label treatment and speaker boundaries.\nCheck repeated posts, excerpts and rebroadcasts for duplicates.');
section(s,455,'Scope of conclusions','If selection favors socialist wording, compare how labels work.\nCampaign-wide frequency claims need a broader sampling frame.');
text(s,'Media-facing guidance and two Jackson releases have already been excluded.',72,605,1120,45,24,muted);
s=slide('Proposed schedule through quarter’s end','Planning recommendation, not an agreed calendar. Exact course deadline is not recorded. Confirm it and translate these relative milestones into dates. Avoid collecting indefinitely at the expense of writing.');
section(s,165,'Next work session','Confirm the deadline and final sampling rules.\nFinish review of the existing 11 coded items.');
section(s,290,'Next week','Fill the most important campaign/source gaps.\nArchive new inclusions and complete missing transcripts.');
section(s,415,'Before the final week','Freeze collection, finish coding and recode a subset.\nBuild comparison tables and draft the report.');
section(s,540,'Final week','Revise the argument, check citations and prepare slides.\nReserve the final two days for proofreading and submission.');
s=slide('What completion will look like','Sources: Project Plan.md, end-of-quarter deliverables and quality checks. Recommended completion criteria. Proposed recoding subset should cover both label-present and label-absent items if both remain in the final sample. Generative AI disclosure and source/version records belong in the project archive.');
section(s,175,'Reviewed dataset','One final coding record per included communication.\nConsistent v0.4 codes, documented exclusions and source links.');
section(s,315,'Comparative report','Explain each case using attributed excerpts and theme patterns.\nState sample limits and report denominators for any counts.');
section(s,455,'Submission package','Final report, presentation, codebook and coded spreadsheet.\nSource archive, review history and AI-use disclosure.');
text(s,'The next priority is settling the sample and coding, then writing the comparison.',72,605,1120,50,25,accent,true);
for(let i=0;i<p.slides.items.length;i++){const png=await p.export({slide:p.slides.items[i],format:'png',scale:1});await fs.writeFile(build+'/slide-'+(i+1)+'.png',new Uint8Array(await png.arrayBuffer()));}
const candidate=build+'/candidate.pptx';await(await PresentationFile.exportPptx(p)).save(candidate);
const result=await finalizePresentation({workspaceDir:root,candidatePath:candidate,finalPath:root+'/outputs/progress-deck/Project Progress November 12.pptx',pythonExecutable:'/Users/danielwareham/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',integrityValidatorPath:skill+'/container_tools/inspect_presentation_package_integrity.py',layoutValidatorPath:skill+'/container_tools/inspect_presentation_layout_geometry.py',layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-heading-fit'],explicitTotalSlideCount:8,fontPolicy:{basis:'design',families:['Arial']},verifyArtifactToolImport:true,receiptPath:build+'/validation.json'});
console.log(JSON.stringify(result));
