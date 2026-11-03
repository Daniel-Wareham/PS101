import fs from 'node:fs/promises';
import path from 'node:path';
import {PresentationFile,FileBlob} from '@oai/artifact-tool';
import {finalizePresentation} from '/Users/danielwareham/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/container_tools/artifact_tool_utils.mjs';
const root=process.cwd(),dir=path.join(root,'.proposal-build/citation-restore');await fs.mkdir(dir,{recursive:true});
const p=await PresentationFile.importPptx(await FileBlob.load(path.join(root,'Daniel Wareham Socialist Campaign Messaging.pptx')));

for(let i=0;i<p.slides.items.length;i++){const b=await p.export({slide:p.slides.items[i],format:'png',scale:1});await fs.writeFile(path.join(dir,`before-${i+1}.png`),new Uint8Array(await b.arrayBuffer()));}
await fs.writeFile(path.join(dir,'inspection.txt'),(await p.inspect({kind:'slide,textbox',maxChars:40000})).ndjson);
const records=(await p.inspect({kind:'textbox',maxChars:50000})).ndjson.split('\n').filter(Boolean).map(x=>JSON.parse(x));
for(const r of records){if(!r.text)continue;const t=p.resolve(r.id);
if(r.text.includes('Campaigns can attach')){t.text.replace('same ideological label.','same ideological label. [1]');t.text.replace('experiments examined.','experiments examined. [2]');}
if(r.text.includes('The project can identify'))t.text.replace('message effects.','message effects. [1]');}
const s=p.slides.add();s.background.fill='#FAF9F6';
function tx(v,x,y,w,h,size,bold=false){const t=s.shapes.add({geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});t.text=v;t.text.style={typeface:'Arial',fontSize:size,bold,color:bold?'#775038':'#24333D'};}
tx('References',72,53,1135,95,43,true);
tx('[1] Entman, R. M. (1993). Framing: Toward clarification of a fractured paradigm. Journal of Communication, 43(4), 51–58.\nhttps://doi.org/10.1111/j.1460-2466.1993.tb01304.x',76,173,1120,160,27);
tx('[2] Ozer, A. L., Sullivan, B. W., & Van, D. S. (2022). Viewed from Different Engels? Differences in reactions to “socialism” as a policy label. Political Research Quarterly, 75(4).\nhttps://doi.org/10.1177/10659129211037402',76,370,1120,210,27);
tx('09',1150,663,65,25,17);
s.speakerNotes.text='[1] Framing theory supports the conceptual claim on slide 3 and the distinction between text frames and audience effects on slide 8. See Entman pp. 52–53. [2] Observational and experimental evidence supports both research findings on slide 3. Research design choices, sample targets, and time estimates are proposals rather than findings requiring empirical citations.';
for (const slide of p.slides.items) slide.speakerNotes.clear();
await fs.mkdir(path.join(dir,'output'),{recursive:true});
const candidate=path.join(dir,'candidate.pptx');await(await PresentationFile.exportPptx(p)).save(candidate);
const sk='/Users/danielwareham/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations';
await finalizePresentation({workspaceDir:root,candidatePath:candidate,finalPath:path.join(dir,'output','cited-final.pptx'),pythonExecutable:'/Users/danielwareham/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',integrityValidatorPath:path.join(sk,'container_tools/inspect_presentation_package_integrity.py'),layoutValidatorPath:path.join(sk,'container_tools/inspect_presentation_layout_geometry.py'),layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-heading-fit'],explicitTotalSlideCount:9,fontPolicy:{basis:'design',families:['Arial']},verifyArtifactToolImport:true,receiptPath:path.join(dir,'validation.json')});
for(let i=0;i<p.slides.items.length;i++){const b=await p.export({slide:p.slides.items[i],format:'png',scale:1});await fs.writeFile(path.join(dir,`after-${i+1}.png`),new Uint8Array(await b.arrayBuffer()));}
await fs.copyFile(path.join(root,'Daniel Wareham Socialist Campaign Messaging.pptx'),path.join(dir,'user-edited-original.pptx'));
await fs.copyFile(path.join(dir,'output','cited-final.pptx'),path.join(root,'Daniel Wareham Socialist Campaign Messaging.pptx'));
console.log('Updated original deck with citations.');
