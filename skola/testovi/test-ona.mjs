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
console.log(pad?'UKUPNO PALO: '+pad:'SVE PROŠLO');process.exit(pad?1:0);
