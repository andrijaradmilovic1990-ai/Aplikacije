// Ulaz bez naloga i prijava, sa lažnim Firebase modulima (prava baza i Google se ne diraju).
// Iz korena repoa: python3 -m http.server 8767 & pa PW=$(npm root -g)/playwright node skola/testovi/test-ulaz.js
const {chromium,devices}=require(process.env.PW);
const U=process.env.U||'http://localhost:8767/skola/';
const APP=`export const initializeApp=()=>({})`;
const AUTH=k=>`export const getAuth=()=>({});export class GoogleAuthProvider{};export const browserLocalPersistence=1;export const setPersistence=async()=>{};export const getRedirectResult=async()=>null;export const signInWithPopup=async()=>{};export const signInWithRedirect=async()=>{};export const signOut=async()=>{window.__odjava=1};export const onAuthStateChanged=(a,f)=>setTimeout(()=>f(${k}),50)`;
const DB=odb=>`const d={};export const getDatabase=()=>({});export const ref=(a,p)=>p;const g=p=>p.split('/').reduce((o,x)=>o&&o[x],d);
export const get=async p=>{(window.__put=window.__put||[]).push(p);${odb?"throw Object.assign(new Error('Permission denied'),{code:'PERMISSION_DENIED'})":"return {val:()=>g(p)}"}};
export const set=async(p,v)=>{(window.__put=window.__put||[]).push(p);const s=p.split('/');let o=d;s.slice(0,-1).forEach(x=>o=o[x]=o[x]||{});o[s.at(-1)]=v};export const onValue=(p,f)=>f({val:()=>p==='.info/connected'?true:g(p)})`;
(async()=>{
const b=await chromium.launch();let a=0,f=0;const ok=(n,c)=>{c?a++:f++;console.log((c?'PROŠLO ':'PALO   ')+n)};const err=[];
const nova=async(m,uredjaj)=>{const c=await b.newContext({viewport:{width:375,height:740},...(uredjaj||{}),serviceWorkers:'block'});const p=await c.newPage();p.gs=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message));
 await c.route(/gstatic|googleapis|firebase/,r=>{const u=r.request().url();p.gs.push(u);if(m.mreza===false)return r.abort();
 const t=u.includes('-app.js')?APP:u.includes('-auth.js')?AUTH(m.k||'null'):u.includes('-database.js')?DB(m.odb):null;return t?r.fulfill({contentType:'text/javascript',headers:{'access-control-allow-origin':'*'},body:t}):r.abort()});return p};
await Promise.all([
(async()=>{const p=await nova({});await p.goto(U);await p.waitForSelector('#btn-gost',{state:'visible'});ok('ulaz: gost i Google dugme',await p.isVisible('#btn-google'));
 await p.click('#btn-gost');await p.waitForSelector('#rod-m');ok('gost: rod + gde se čuva napredak',(await p.innerText('#savet')).includes('ovom uređaju'));
 await p.click('#rod-m');await p.click('#btn-nastavi');await p.click('.opc');await p.click('#dalje');ok('gost: bez „Imam primedbu" (nema kome)',!(await p.$('#primedba')));await p.click('#dalje');await p.click('.opc');
 ok('gost: ništa nije čitano ni pisano u bazu',!(await p.evaluate(()=>window.__put)));
 const pre=p.gs.length;await p.goto(U);await p.waitForSelector('#btn-nastavi');ok('gost: ponovni ulazak bez pitanja, nastavlja',(await p.textContent('#btn-nastavi'))==='Nastavi'&&!(await p.$('#rod-m')));
 ok('gost: drugi put se Firebase i ne učitava',p.gs.length===pre);ok('gost: bez pominjanja Helene',!(await p.innerText('#app')).includes('Helen'));
 await p.click('#btn-metod');ok('gost: metod u muškom rodu',(await p.innerText('#app')).includes('razumeo'));await p.click('#na-prijavu');await p.waitForSelector('#btn-google',{state:'visible'});ok('gost: može na prijavu',true);
 await p.click('#btn-gost');await p.waitForSelector('#btn-nastavi');ok('gost: napredak ostao posle povratka',(await p.textContent('#btn-nastavi'))==='Nastavi')})(),
(async()=>{const p=await nova({mreza:false});await p.goto(U);await p.waitForSelector('#btn-gost',{state:'visible'});ok('Firebase nedostupan: gost ipak ulazi',(await p.innerText('#gate-sub')).includes('gost'));await p.click('#btn-gost');await p.click('#rod-z');await p.waitForSelector('#btn-nastavi')})(),
(async()=>{const p=await nova({k:"{uid:'x1'}",odb:true});await p.goto(U);await p.waitForSelector('#btn-gost',{state:'visible'});ok('nalog bez pristupa: jasna poruka i odjava',(await p.innerText('#gate-sub')).includes('nema pristup')&&!!(await p.evaluate(()=>window.__odjava)));await p.click('#btn-gost');await p.waitForSelector('#rod-m');ok('nalog bez pristupa: ulazi kao gost',true)})(),
(async()=>{const p=await nova({k:"{uid:'x2'}"});await p.goto(U);await p.click('#rod-z');await p.waitForSelector('#btn-nastavi');await p.click('#btn-nastavi');await p.click('.opc');await p.click('#dalje');
 const w=await p.evaluate(()=>window.__put);ok('prijavljen drugi nalog: piše samo u svoj čvor',w.length>1&&w.every(x=>x.startsWith('skola_gost/x2')));ok('prijavljen: ima „Imam primedbu"',!!(await p.$('#primedba')))})(),
(async()=>{const p=await nova({},devices['iPhone 13']);await p.goto(U);await p.click('#btn-gost');await p.waitForSelector('#savet');ok('iPhone: savet za početni ekran',(await p.innerText('#savet')).includes('početni ekran'))})()
]);
ok('bez JS grešaka',!err.length);if(err.length)console.log(err);
console.log(`UKUPNO ${a}/${a+f}`);await b.close();process.exit(f?1:0)})().catch(e=>{console.log('PALO   '+e.message);process.exit(1)});
