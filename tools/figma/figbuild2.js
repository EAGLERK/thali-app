const FLOWS=[["11 Onboarding, other paths", [["01", "Shared flat: roommate name"], ["02", "Monthly budget"], ["03", "Skipped back-up: Home"]]], ["12 Add a place", [["01", "Add a place: Save disabled"], ["02", "Details filled"], ["03", "Saved: shows in the list"]]], ["13 Order and check back", [["01", "Compare apps"], ["02", "Opening app: dish name copied"], ["03", "Back from app: did you order?"], ["04", "Edit the amount"], ["05", "Didn't order: nothing logged"]]], ["14 Errors and limits", [["01", "Name empty: Next still enabled (no check)"], ["02", "Phone too short: Send code disabled"], ["03", "Code incomplete: Verify disabled"], ["04", "No amount: Save disabled"], ["05", "Unusual amount warning"], ["06", "Over budget: Home"], ["07", "Over budget: dinner over today"], ["08", "Over budget: Insights"], ["09", "Takeaway limit reached (shared)"], ["10", "Search: no results"], ["11", "Missed check-in: yesterday not logged"], ["12", "Notifications blocked"], ["13", "Delete everything: confirm"], ["14", "App didn't open (desktop browser)"]]]];
const W=390,H=664,GAP=72,PAD=64;
const page=await figma.getNodeByIdAsync('9:2');
if(page?.type!=='PAGE')return {pageNotFound:true};
await figma.setCurrentPageAsync(page);
await Promise.all([{family:'Inter',style:'Regular'},{family:'Inter',style:'Semi Bold'},{family:'Inter',style:'Bold'}].map(f=>figma.loadFontAsync(f)));
const gray={r:.42,g:.42,b:.42},ink={r:.078,g:.078,b:.078},brand={r:.341,g:.098,b:.722},red={r:.71,g:.33,b:.06};
const arrow=async(par,x,y,len)=>{const v=figma.createVector();par.appendChild(v);await v.setVectorNetworkAsync({vertices:[{x:0,y:0},{x:len,y:0,strokeCap:'ARROW_LINES'}],segments:[{start:0,end:1}],regions:[]});v.fills=[];v.strokes=[{type:'SOLID',color:gray}];v.strokeWeight=2;v.x=x;v.y=y;v.name='arrow';return v};
// 1) fix old double-headed connectors
let fixed=0;for(const ln of page.findAllWithCriteria({types:['LINE']})){const par=ln.parent;if(!par||par.type!=='SECTION')continue;await arrow(par,ln.x,ln.y,ln.width);ln.remove();fixed++}
// 2) skip if already built
const have=new Set(page.children.filter(n=>n.type==='SECTION').map(n=>n.name));
const T=(s,size,style,col)=>{const t=figma.createText();t.fontName={family:'Inter',style};t.characters=s;t.fontSize=size;t.fills=[{type:'SOLID',color:col}];return t};
let y=Math.max(...page.children.map(n=>n.y+n.height))+160;const map={};const created=[];
for(const [flow,states] of FLOWS){
 if(have.has(flow))continue;
 const isErr=flow.startsWith('14');
 const sec=figma.createSection();sec.name=flow;created.push(sec.id);
 const n=states.length;const sw=PAD+120+n*W+(n-1)*GAP+PAD;const rowH=40+H;const sh=PAD+64+rowH+56+rowH+PAD;
 sec.resizeWithoutConstraints(sw,sh);sec.x=0;sec.y=y;y+=sh+120;
 const tt=T(flow.replace(/^(\d\d) /,'$1 · '),36,'Bold',isErr?red:ink);sec.appendChild(tt);tt.x=PAD;tt.y=PAD-8;
 const cnt=T(isErr?n+' states · each one stands alone, not a sequence':n+' states',18,'Regular',gray);sec.appendChild(cnt);cnt.x=PAD+tt.width+16;cnt.y=PAD+6;
 for(const [r,th] of [[0,'light'],[1,'dark']]){
  const ry=PAD+64+r*(rowH+56);
  const rl=T(th==='light'?'Light':'Dark',18,'Semi Bold',brand);sec.appendChild(rl);rl.x=PAD;rl.y=ry+40+H/2-12;
  for(let i=0;i<n;i++){const [id,label]=states[i];
   const x=PAD+120+i*(W+GAP);const sn=String(i+1).padStart(2,'0');
   const lb=T(sn+'  '+label,15,'Semi Bold',ink);sec.appendChild(lb);lb.x=x;lb.y=ry;
   if(lb.width>W){lb.textAutoResize='TRUNCATE';lb.resize(W,lb.height)}
   const fr=figma.createFrame();fr.name=flow.slice(0,2)+'.'+sn+' '+label+' — '+(th==='light'?'Light':'Dark');
   fr.resize(W,H);fr.cornerRadius=20;fr.clipsContent=true;fr.fills=[{type:'SOLID',color:th==='light'?{r:.95,g:.94,b:.92}:{r:.1,g:.1,b:.1}}];
   fr.strokes=[{type:'SOLID',color:isErr?red:{r:.85,g:.85,b:.85}}];fr.strokeWeight=isErr?2:1;
   sec.appendChild(fr);fr.x=x;fr.y=ry+40;map[flow.slice(0,2)+'|'+id+'|'+th]=fr.id;
   if(i<n-1&&!isErr)await arrow(sec,x+W+12,ry+40+H/2,GAP-24);
  }
 }
}
return {fixedArrows:fixed,newSections:created.length,frames:Object.keys(map).length,map};
