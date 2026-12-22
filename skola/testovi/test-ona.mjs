// Dodatak ona.js: node skola/testovi/test-ona.mjs (iz korena repoa)
import {OBLASTI} from '../lekcije.js';
import * as O from '../ona.js';
let pad=0;const ok=(n,u,x='')=>{console.log((u?'PROŠLO ':'PALO   ')+n+(u?'':' '+x));if(!u)pad++};
const L=OBLASTI.flatMap(o=>o.lekcije),ids=new Set(L.map(l=>l.id));
const tekst=()=>JSON.stringify(L);
const pre=JSON.parse(tekst());
const pr=O.primeni(L);
ok('svaka zamena pogađa tekst',!pr.length,pr.join(' | '));
ok('ROD/SALE/TIHO: postojeće lekcije',[...Object.keys(O.ROD),...Object.keys(O.SALE),...Object.keys(O.TIHO)].every(i=>ids.has(i)));
const los=[];for(const [id,s] of Object.entries(O.SALE))for(const i of Object.keys(s)){const l=L.find(x=>x.id===id);if(!l.delovi[i])los.push(id+'/'+i);const t=O.TIHO[id];if(t==='*'||(t||[]).includes(+i))los.push('tiho '+id+'/'+i)}
ok('šale na postojećim delovima i nijedna na ozbiljnom',!los.length,los.join(' '));
ok('bez „kao pisac" i muških oblika uz „si"',!/[Kk]ao pisac|sebe kao pisca/.test(tekst())&&!/\b(si|nisi) (već |sad |tada |do sada |nekad |se )?(bio|čuo|video|rekao|mislio|dao|kupio|naučio|uradio|primetio|osetio|voleo|napisao|pročitao|platio|uložio|siguran|bolestan|gladan|umoran)(?![\wčćžšđ])/.test(tekst()));
ok('tačni odgovori i broj opcija isti kao pre',L.every((l,i)=>l.kuka.t===pre[i].kuka.t&&l.delovi.every((d,j)=>d.pr.t===pre[i].delovi[j].pr.t&&d.pr.o.length===pre[i].delovi[j].pr.o.length)));
const sve=Object.values(O.SALE).flatMap(Object.values);ok('šale se ne ponavljaju',new Set(sve).size===sve.length);
let uk=0,sa=0;for(const l of L)l.delovi.forEach((d,i)=>{uk++;if(O.posleProvere(l.id,i,true))sa++});
console.log(`šala ${sve.length}; posle provere se nešto pojavi ${sa}/${uk}`);
// muška verzija
O.postaviRod('m');const M=JSON.parse(JSON.stringify(pre)),pm=O.primeni(M),mt=JSON.stringify(M);
ok('muški: svaka zamena pogađa tekst',!pm.length,pm.join(' | '));
ok('muški: ništa lično (pisac, pisanje, smene)',!/[Kk]ao pisac|sebe kao pisca|da pišeš —|tvoje pisanje|tvom pisanju|Tvoje priče|smene utiču|posle smene/.test(mt),(mt.match(/.{30}([Kk]ao pisac|da pišeš —|tvoje pisanje|smene utiču|posle smene).{20}/)||[''])[0]);
ok('muški: SALE_M menja postojeće šale',Object.entries(O.SALE_M).every(([id,x])=>Object.keys(x).every(i=>O.SALE[id]&&O.SALE[id][i])));
const zen=/\b(?:si|nisi|sam|nisam|ako si|mogla)\b[^.„"]{0,20}?(?<![\wčćžšđ])(?:[a-zčćžšđ]{2,}(?:ala|ila|ela|ula|šla)|važna|bolja|pametnija|opasnija|sama)(?![\wčćžšđ])|(?:Pogrešila|pogledala|mogla|krenula) s/i,lz=[];
for(const l of M){l.delovi.forEach((d,i)=>{for(const t of [true,false]){const x=O.posleProvere(l.id,i,t);if(zen.test(x))lz.push(l.id+'/'+i+': '+x)}});const k=O.naKraju(l.id);if(zen.test(k))lz.push(k)}
for(let i=0;i<40;i++){const k=O.posleKartica('2027-01-'+i);if(zen.test(k))lz.push(k)}
ok('muški: šale i dosetke bez ženskog roda',!lz.length,[...new Set(lz)].join(' | '));
ok('muški: svaka dosetka-zamena pogađa',O.DOSETKE_M.every(([z])=>[...O.TACNO,...O.NETACNO,...O.KRAJ,...O.PONOVLJENO].some(x=>x.includes(z))));
O.postaviRod('z');ok('ženski posle vraćanja: Pogrešila/pisala i dalje tu',O.NETACNO.some(x=>x.includes('Pogrešila')));
console.log(pad?'UKUPNO PALO: '+pad:'SVE PROŠLO');process.exit(pad?1:0);
