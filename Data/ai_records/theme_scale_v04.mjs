import fs from 'node:fs/promises';
import {SpreadsheetFile,FileBlob} from '@oai/artifact-tool';
const root='/Users/danielwareham/Library/CloudStorage/OneDrive-CaliforniaInstituteofTechnology/PS101';
const p=root+'/outputs/maine-initial/Campaign Data.xlsx';
const w=await SpreadsheetFile.importXlsx(await FileBlob.load(p));
const c=w.worksheets.getItem('Coding'),cb=w.worksheets.getItem('Codebook');
const b=await w.render({sheetName:'Coding',range:'H35:M37',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/scale-before.png',new Uint8Array(await b.arrayBuffer()));
if(process.argv[2]==='preview')process.exit(0);
const dir=root+'/Data/exports/2026-11-12-codebook-v04';await fs.mkdir(dir,{recursive:true});
const q=x=>'"'+String(x instanceof Date?x.toISOString().slice(0,10):x??'').replaceAll('"','""')+'"';
const csv=s=>s.getUsedRange().values.map(r=>r.map(q).join(',')).join('\n')+'\n';
for(const name of ['Coding','Codebook','Read me','Decisions'])await fs.writeFile(dir+'/'+name+'-before.csv',csv(w.worksheets.getItem(name)));
let converted=0,target=0;
const rows=c.getRange('A2:P45').values;
for(let i=0;i<rows.length;i++){
 const r=rows[i];if(!r[0])continue;
 for(let j=8;j<=12;j++)if(r[j]===1||r[j]==='1'){r[j]=2;converted++;}
 r[5]='v0.4';
 if(r[0]==='CA34-AGT-001-R1'){
  r.splice(8,5,2,0,0,0,1);r[3]='AI draft; themes reviewed by Daniel Wareham';r[4]=new Date('2026-11-12T12:00:00Z');target=i+2;
  r[15]='Researcher theme review 2026-11-12: affordability substantive (2); redistribution, government control and extremism absent (0); political identity mentioned without substantive discussion (1). Supersedes prior theme uncertainty in this row. Label present/self-identification unchanged; treatment and final inclusion still TODO. Prior row preserved in v0.4 migration snapshot.';
 }else if(r[2]==='initial')r[15]+=' v0.4 scale migration: previous substantive 1 becomes 2; prior notes may refer to old numeric codes. Existing 0/TODO retained provisionally; review for passing mentions (1).';
 c.getRange('F'+(i+2)).values=[[r[5]]];
 c.getRange('I'+(i+2)+':M'+(i+2)).values=[r.slice(8,13)];
 c.getRange('P'+(i+2)).values=[[r[15]]];
 if(i+2===target)c.getRange('D'+target+':E'+target).values=[[r[3],r[4]]];
}
c.getRange('I2:M201').dataValidation={rule:{type:'list',values:['0','1','2','TODO']}};
const topics=['Costs of living, prices, wages or household purchasing power.','Shifting resources through taxes, transfers, wealth distribution or public provision.','State ownership, regulation or government versus market power.','Radicalism, danger, ideological excess or distance from mainstream politics.','Political group membership, ideological identity or belonging.'];
const rule=' 0 = absent; 1 = mentioned only; 2 = substantive discussion; TODO = unassessed/uncertain. Substantive means developed through explanation, policy proposal, argument, example or consequence; a passing reference or standalone identity label is 1. Depth, not approval or importance.';
cb.getRange('C36:D40').values=topics.map(t=>[t+rule,'0; 1; 2; TODO']);
cb.getRange('C36:D40').format.rowHeight=120;
for(const r of [33,61])cb.getRange('C'+r).values=[['v0.4 (2026-11-12): theme depth 0 absent, 1 mention only, 2 substantive, TODO uncertain. Earlier v0.2/v0.3 binary 1 maps to 2; historical snapshots retained.']];
const rm=w.worksheets.getItem('Read me');rm.getRange('B7').values=[['Themes (v0.4): 0 absent; 1 mentioned only; 2 substantively discussed; TODO uncertain/unassessed. A substantive discussion develops the theme through explanation, proposal, argument, example or consequence. Label presence is coded separately.']];rm.getRange('B18').values=[['v0.4, Nov 12, 2026. Theme-depth scale adopted by researcher. Previous 1 values migrated to 2; prior versions saved in Data/exports/2026-11-12-codebook-v04. Existing zeros require mention-level review.']];
const d=w.worksheets.getItem('Decisions');let last=0;d.getRange('A1:A101').values.forEach((r,i)=>{if(r[0])last=i+1;});
d.getRange('A'+(last+1)+':I'+(last+1)).values=[['D-20261112-V04',new Date('2026-11-12T12:00:00Z'),'codebook','All theme fields; CA34-AGT-001-R1','Distinguish passing mentions from substantive discussion','Adopt 0/1/2/TODO. Convert old substantive 1 to 2. Apply researcher values 2,0,0,0,1 to CA34-AGT-001-R1.','User explicitly approved new scale and supplied item judgment. Labels, sample status and analysis flags unchanged. Pre-migration CSVs preserve prior coding.','v0.4','Other items: review old 0/TODO and substantive thresholds for mention-only cases. Migration is not independent recoding.']];
const rv=w.worksheets.getItem('TODO review');const rr=rv.getRange('A1:D101').values;for(let i=0;i<rr.length;i++)if(rr[i][0]==='CA34-AGT-001-R1')rv.getRange('D'+(i+1)).values=[['Theme review resolved by researcher 2026-11-12 under v0.4: 2,0,0,0,1. Label treatment, final inclusion and any remaining unit/duplicate decisions still TODO.']];
w.recalculate();
if(!target||JSON.stringify(c.getRange('I'+target+':M'+target).values[0])!=='[2,0,0,0,1]')throw Error('Target validation');
const after=await w.render({sheetName:'Coding',range:'H35:M37',scale:1,format:'png'});await fs.writeFile('/private/tmp/ps101-template-build/scale-after.png',new Uint8Array(await after.arrayBuffer()));
await(await SpreadsheetFile.exportXlsx(w)).save(p);
for(const name of ['Coding','Codebook','Read me','Decisions','TODO review'])await fs.writeFile(dir+'/'+name+'.csv',csv(w.worksheets.getItem(name)));
await fs.copyFile('/private/tmp/ps101-template-build/theme-scale.mjs',root+'/Data/ai_records/theme_scale_v04.mjs');
console.log('Converted '+converted+' old 1 values to 2; applied researcher theme judgments; updated validation and v0.4 definitions.');
