const {chromium,devices}=require('playwright');const path=require('path'),fs=require('fs');const D=__dirname+'/';const APP='file://'+path.resolve(__dirname,'../../app/index.html');const OUT=D+'out/figcap2/';fs.mkdirSync(OUT,{recursive:true});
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

c.on('page',pg=>{if(pg!==p)pg.close().catch(()=>{})});
const back=async()=>{await p.clock.setSystemTime(new Date(await p.evaluate(()=>Date.now())+12000));await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await W(500)};
await p.goto(APP);await W(2400);
// ---- Onboarding: other paths + input errors
await p.tap('text=Get started');
await st('14 Errors and limits','01','Name empty: Next still enabled (no check)',async()=>{await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,9999))});
await p.fill('[data-inp="onb.name"]','Rahul');
await st('11 Onboarding, other paths','01','Shared flat: roommate name',async()=>{await p.tap('text=Shared flat');await W(200);await p.locator('input[placeholder*="split food"]').fill('Vikram')});
await p.tap('text=Next');await p.tap('text=Full kitchen');await p.tap('text=Next');
await st('11 Onboarding, other paths','02','Monthly budget',async()=>{await p.locator('.seg button',{hasText:'Monthly'}).first().tap()});
await p.locator('.seg button',{hasText:'Weekly'}).first().tap();
await p.tap('text=Show my first week');await p.tap('text=Start using Thali');
await st('14 Errors and limits','02','Phone too short: Send code disabled',async()=>{await p.fill('[data-inp="si.phone"]','98765')});
await p.fill('[data-inp="si.phone"]','9876543210');await p.tap('[data-act="sendotp"]');await W(300);
await st('14 Errors and limits','03','Code incomplete: Verify disabled',async()=>{await p.fill('[data-inp="si.otp"]','123')});
await st('11 Onboarding, other paths','03','Skipped back-up: Home',async()=>{await p.locator('.back').first().tap();await W(400);await p.tap('[data-act="skipsignin"]')});
// ---- Add a place
await st('12 Add a place','01','Add a place: Save disabled',async()=>{const b=p.locator('[data-act="newplace"]').first();await b.scrollIntoViewIfNeeded();await b.tap()});
await st('12 Add a place','02','Details filled',async()=>{await p.fill('[data-inp="np.place"]','Annapurna Mess');await p.fill('[data-inp="np.name"]','Veg thali');await p.fill('[data-inp="np.price"]','80')});
await st('12 Add a place','03','Saved: shows in the list',async()=>{await p.tap('[data-act="addplace"]')});
await p.evaluate(()=>document.querySelector('.phone .scr').scrollTo(0,0));
// ---- Order and check back
await setS(S=>{S.apps={swiggy:true,zomato:true,blinkit:true};S.screen='plan'});
await nav('plan');
await st('13 Order and check back','01','Compare apps',async()=>{await p.tap('.chips.rail >> text=Order');await W(300);await p.tap('button.meal >> nth=0')});
await st('13 Order and check back','02','Opening app: dish name copied',async()=>{await p.locator('.sheet [data-act="openapp"]').first().tap()});
await st('14 Errors and limits','14','App didn\'t open (desktop browser)',async()=>{await W(1600)});
await W(3500);
await st('13 Order and check back','03','Back from app: did you order?',async()=>{await back()});
await st('13 Order and check back','04','Edit the amount',async()=>{await p.tap('[data-act="awaydiff"]')});
await esc();
await nav('plan');await p.tap('.chips.rail >> text=Order');await W(300);await p.tap('button.meal >> nth=0');await W(300);await p.locator('.sheet [data-act="openapp"]').first().tap();await W(5500);await back();
await st('13 Order and check back','05','Didn\'t order: nothing logged',async()=>{await p.tap('[data-act="awayno"]');await W(300)});
// ---- Over budget
await W(3200);await p.tap('.nav .fab');await W(400);
await st('14 Errors and limits','04','No amount: Save disabled',async()=>{});
await st('14 Errors and limits','05','Unusual amount warning',async()=>{await p.fill('[data-inp="log.amt"]','2400');await p.fill('[data-inp="log.what"]','Party order').catch(()=>{})});
await p.tap('[data-act="save"]');await W(3400);
await st('14 Errors and limits','06','Over budget: Home',async()=>{await nav('home')});
await st('14 Errors and limits','07','Over budget: dinner over today',async()=>{await nav('plan')});
await st('14 Errors and limits','08','Over budget: Insights',async()=>{await nav('insights')});
await st('14 Errors and limits','09','Takeaway limit reached (shared)',async()=>{for(let k=0;k<3&&!(await p.locator('.nav [data-go="shared"]').count());k++)await setS(S=>{S.onb.living='partner';S.tkLimit=1});await p.tap('.nav [data-go="shared"]');await W(400)});
await setS(S=>{S.onb.living='pg'});
await st('14 Errors and limits','10','Search: no results',async()=>{await nav('plan');await p.tap('[data-act="search"]');await p.fill('#sq','pizzaa')});
await p.tap('[data-act="sqcancel"]').catch(()=>{});
await st('14 Errors and limits','11','Missed check-in: yesterday not logged',async()=>{for(let k=0;k<3&&!(await p.locator('text=dinner isn').count());k++)await setS(S=>{S.picked={id:'x',name:'Egg curry and rice',price:55,kind:'Cooked',at:Date.now()-86400000};S.screen='home'})});
await st('14 Errors and limits','12','Notifications blocked',async()=>{await p.tap('[data-go="you"]');const v=p.locator('[data-v="pnotif"]').first();await v.scrollIntoViewIfNeeded();await v.tap()});
await esc();
await st('14 Errors and limits','13','Delete everything: confirm',async()=>{await p.locator('[data-act="wipe"]').scrollIntoViewIfNeeded();await p.tap('[data-act="wipe"]')});
require('fs').writeFileSync(OUT+`manifest-${THEME}.json`,JSON.stringify(shots,null,1));console.log(THEME,'captured',shots.length);await b.close()})();
