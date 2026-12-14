const {chromium,devices}=require('playwright');const path=require('path'),fs=require('fs');const D=__dirname+'/';const APP='file://'+path.resolve(__dirname,'../../app/index.html');const OUT=D+'out/figcap/';fs.mkdirSync(OUT,{recursive:true});
const THEME=process.argv[2]||'light';const KEY='thali-preview-v1';
const shots=[];
(async()=>{const b=await chromium.launch();
const mk=async()=>{const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:2,colorScheme:THEME,timezoneId:'Asia/Kolkata'});await c.clock.setSystemTime(new Date('2026-12-10T20:15:00+05:30'));await require(D+'cdnroute.js')(c);const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>console.log('PAGEERR',e.message));return {c,p}};
let {c,p}=await mk();
const W=ms=>p.waitForTimeout(ms);
const snap=async(flow,id,label)=>{await W(650);const f=`${flow}__${id}__${THEME}.png`;await p.screenshot({path:OUT+f});shots.push({flow,id,label,theme:THEME,file:f});};
const st=async(flow,id,label,fn)=>{try{await fn();await snap(flow,id,label)}catch(e){console.log('FAIL',flow,id,e.message.split('\n')[0])}};
const setS=async(fn)=>{await p.evaluate(`(()=>{const S=JSON.parse(localStorage.getItem('${KEY}'));(${fn})(S);localStorage.setItem('${KEY}',JSON.stringify(S))})()`);await p.reload();await W(2600)};
const esc=async()=>{await p.keyboard.press('Escape');await W(450)};
const nav=async(g)=>{if(!(await p.locator('.nav').count())){await p.locator('.back, [aria-label="Back"]').first().tap().catch(()=>{});await W(400)}await p.tap(`.nav [data-go="${g}"]`);await W(500)};
// ---------- 1 Onboarding
await p.goto(APP);await W(400);
await W(800);
await st('01 Onboarding','01','Welcome',async()=>{await W(600)});
await st('01 Onboarding','03','Your name',async()=>{await p.tap('text=Get started')});
await st('01 Onboarding','04','Your name, filled',async()=>{await p.fill('[data-inp="onb.name"]','Rahul')});
await st('01 Onboarding','05','Cooking setup',async()=>{await p.tap('text=Next')});
await st('01 Onboarding','06','Cooking setup, picked',async()=>{await p.tap('text=Full kitchen')});
await st('01 Onboarding','07','Weekly budget',async()=>{await p.tap('text=Next')});
await st('01 Onboarding','08','Your first week',async()=>{await p.tap('text=Show my first week')});
await st('01 Onboarding','09','Save your plan (back up)',async()=>{await p.tap('text=Start using Thali')});
await st('01 Onboarding','10','Phone number filled',async()=>{await p.fill('[data-inp="si.phone"]','9876543210')});
await st('01 Onboarding','11','Enter code',async()=>{await p.tap('[data-act="sendotp"]')});
await st('01 Onboarding','12','Code filled',async()=>{await p.fill('[data-inp="si.otp"]','123456')});
// skip back-up so the rest of the flows start clean
await p.evaluate(()=>{}); 

await setS(S=>{S.screen='home'});
if(await p.locator('[data-act="skipsignin"]').count())await p.tap('[data-act="skipsignin"]');
if(await p.locator('[data-act="verify"]').count()){await p.fill('[data-inp="si.otp"]','123456').catch(()=>{});await p.tap('[data-act="verify"]').catch(()=>{});await W(600)}
// ---------- 2 Home
await st('02 Home','01','Home, first day',async()=>{});
await st('02 Home','02','Home, scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
// ---------- 3 Plan dinner
await st('03 Plan dinner','01','Tonight list',async()=>{await nav('plan')});
await st('03 Plan dinner','02','Filter: Tiffin',async()=>{await p.tap('.chips.rail >> text=Tiffin')});
await p.tap('.chips.rail >> text=All').catch(()=>{});
await st('03 Plan dinner','03','Week view',async()=>{const s=p.locator('.seg button',{hasText:'week'});if(await s.count())await s.first().tap();else throw new Error('no week seg')});
const tn=p.locator('.seg button',{hasText:'Tonight'});if(await tn.count())await tn.first().tap();await W(300);
await st('03 Plan dinner','04','Meal: compare apps',async()=>{await p.tap('button.meal >> nth=0')});
await st('03 Plan dinner','05','Recipe',async()=>{await p.tap('.sheet [data-act="recipe"]')});
await st('03 Plan dinner','06','Recipe, scrolled',async()=>{await p.evaluate(()=>{const s=document.querySelector('.sheet .shb')||document.querySelector('.sheet');s.scrollTo(0,9999)})});
await st('03 Plan dinner','07','Back to apps',async()=>{await p.tap('[data-act="cmpback"]')});
await st('03 Plan dinner','08','Picked (toast)',async()=>{await p.locator('.sheet [data-pick]').first().tap()});
await st('03 Plan dinner','09','Shopping list',async()=>{await esc().catch(()=>{});await nav('plan');await p.locator('.seg button',{hasText:'week'}).first().tap();await W(400);const l=p.locator('[data-go="list"]');await l.first().scrollIntoViewIfNeeded();await l.first().tap()});
await st('03 Plan dinner','10','Shopping list, scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
// ---------- 4 Search
await nav('plan');{const t=p.locator('.seg button',{hasText:'Tonight'});if(await t.count()){await t.first().tap();await W(300)}}
await st('04 Search','01','Search focused',async()=>{await p.tap('[data-act="search"]')});
await st('04 Search','02','Results: "egg"',async()=>{await p.fill('#sq','egg')});
await st('04 Search','03','No results',async()=>{await p.fill('#sq','pizzaa')});
await p.tap('[data-act="sqcancel"]').catch(()=>{});
// ---------- 5 Dinner check-in
await st('05 Dinner check-in','01','Home, dinner planned',async()=>{await nav('home')});
await st('05 Dinner check-in','02','Did you eat as planned?',async()=>{await p.tap('[data-act="checkin"]')});
await st('05 Dinner check-in','03','Edit amount',async()=>{await p.tap('.amtx .lnk')});
await esc();
await st('05 Dinner check-in','04','Closed: ask again later',async()=>{await p.tap('[data-act="checkin"]');await W(500);await p.tap('.sheet [aria-label="Close"]')});
await st('05 Dinner check-in','05','Yesterday not logged',async()=>{await setS(S=>{S.picked.at=Date.now()-86400000;S.screen='home'})});
await st('05 Dinner check-in','06','Logged',async()=>{await p.tap('[data-act="eatyes"]')});
// ---------- 6 Log a spend
await W(3600);await st('06 Log a spend','01','Log a spend',async()=>{await p.tap('.nav .fab')});
await st('06 Log a spend','02','Amount entered',async()=>{await p.fill('[data-inp="log.amt"]','140');await p.fill('[data-inp="log.what"]','Egg fried rice').catch(()=>{})});
await st('06 Log a spend','03','Unusual amount warning',async()=>{await p.fill('[data-inp="log.amt"]','9000')});
await st('06 Log a spend','04','Saved (toast)',async()=>{await p.tap('[data-act="fixamt"]');await W(300);await p.tap('[data-act="save"]')});
// ---------- 7 Insights
await st('07 Insights','01','Insights, early days',async()=>{await nav('insights')});
await setS(S=>{});
await p.tap('[data-act="loadsample"]').catch(async()=>{await nav('home');await p.tap('[data-act="loadsample"]').catch(()=>{})});await W(500);
await st('07 Insights','02','Insights, sample week',async()=>{await nav('insights')});
await st('07 Insights','03','Insights, scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
await st('02 Home','03','Home, sample week',async()=>{await nav('home')});
await st('02 Home','04','Home, sample week scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
// ---------- 8 Splits
await st('08 Splits','01','Splits',async()=>{await nav('splits')});
await st('08 Splits','02','Send pay link',async()=>{await p.tap('[data-act="paylink"]')});
await esc();
await st('08 Splits','03','Settled',async()=>{await p.tap('[data-act="settle"]')});
await esc();
await st('08 Splits','04','Log a shared spend',async()=>{await p.tap('[data-act="newlog"][data-split="1"]')});
await esc();
// ---------- 9 Couple / shared budget
await st('09 Shared budget','01','Our food budget',async()=>{await setS(S=>{S.onb.living='partner'});await p.tap('.nav [data-go="shared"]');await W(400)});
await st('09 Shared budget','02','Our food budget, scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
await setS(S=>{S.onb.living='pg'});
// ---------- 10 Profile & settings
await st('10 Profile','01','Profile',async()=>{await p.tap('[data-go="you"]')});
await st('10 Profile','02','Profile, scrolled',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,0));
for(const [v,l] of [['pname','Your name'],['pbudget','Food budget'],['pdiet','What you eat'],['pcook','Cooking'],['papps','Your apps'],['ptime','Dinner check-in time'],['pnotif','Phone notifications'],['ptheme','Appearance'],['pbackup','Back up'],['pabout','About']]){
  await st('10 Profile',String(3+['pname','pbudget','pdiet','pcook','papps','ptime','pnotif','ptheme','pbackup','pabout'].indexOf(v)).padStart(2,'0'),l,async()=>{await p.locator(`[data-v="${v}"]`).first().scrollIntoViewIfNeeded();await p.tap(`[data-v="${v}"]`)});await esc();
}
await st('10 Profile','13','Delete everything?',async()=>{await p.locator('[data-act="wipe"]').scrollIntoViewIfNeeded();await p.tap('[data-act="wipe"]')});
require('fs').writeFileSync(OUT+`manifest-${THEME}.json`,JSON.stringify(shots,null,1));console.log(THEME,'captured',shots.length);await b.close()})();
