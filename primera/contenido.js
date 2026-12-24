// Arma el material de cada clase de licencia. Todas usan la misma estructura; solo cambia el contenido.
const EXB={n:35,min:45,ok:33,max:38,dob:3},EXA={n:20,min:35,ok:17,max:20,dob:0};
const PACKS={};
PACKS.B={listo:1,lib:"libro",doc:"Libro para la Conducción en Chile, clase B",ini:6,fin:170,min:4,ex:EXB,cuota:[2,5,1,5,4,10,4,1,3],
 partes:[[6,"Siniestros de tránsito"],[10,"Principios de la conducción"],[32,"Convivencia vial"],[36,"La persona en el tránsito"],[67,"Usuarios vulnerables"],[76,"Normas de circulación"],[108,"Circunstancias especiales"],[126,"Conducción eficiente"],[135,"Informaciones importantes"],[149,"Señales"],[161,"Glosario"],[167,"Cómo obtener la licencia"]],
 temas:TEMAS.map((t,i)=>[6*i+6,t]),caps:CAPS,qs:QS,cards:CARDS,vf:VF,pares:PARES};
// Devuelve el paquete de una clase, ya armado
function PK(id){const k=PACKS[id]||PACKS.B;if(k.pags)return k;
 const fuera=k.salta||[];k.pags=Array.from({length:k.fin-k.ini+1},(_,i)=>k.ini+i).filter(p=>!fuera.some(([a,b])=>p>=a&&p<=b));
 if(k.listo)return k;k.listo=1;
 const A=id[0]=="A";k.lib=id=="D"?"cuestionario":"libro";k.min=A?8:id=="D"?2:4;k.ex=A?EXA:id=="D"?{n:12,min:30,ok:9,max:12,dob:0}:EXB;
 const cap=p=>{let c=0;k.partes.forEach(([x],i)=>{if(x<=p)c=i});return c+1},moto=t=>id=="C"?t.replace("tu auto","tu moto").replace("mecánicas del auto","mecánicas"):t;
 const senal=n=>{const i=SIGNS.findIndex(s=>s[0]==n),s=SIGNS[i],o=SIGNS.filter(x=>x!=s&&x[3]==s[3]&&!(s[4]&&x[4]==s[4]));return{i,s,x:[o[(i*7+3)%o.length][0],o[(i*7+3+(o.length>>1))%o.length][0]]}};
 k.qs=[...k.qs.map(([p,q,o,e])=>[cap(p),q,o,e,p]),...k.reusa.map(([t,p])=>{const q=QS.find(q=>q[1].startsWith(t));return[cap(p),moto(q[1]),q[2].map(moto),moto(q[3]),p]}),...k.senales.map(([n,p])=>{const {i,s,x}=senal(n);return[cap(p),"¿Qué indica esta señal?",[s[0],...x],s[2],p,i]})].sort((a,b)=>a[4]-b[4]);
 k.caps=k.partes.map(([p,t],i)=>[t,`Páginas ${p} a ${(k.partes[i+1]?.[0]??k.fin+1)-1}`]);
 k.cards=k.partes.flatMap((_,c)=>{const l=k.qs.filter(q=>q[0]==c+1&&!/^¿Cu[aá]l de est/.test(q[1])),paso=Math.max(1,l.length/9);return Array.from({length:Math.min(9,l.length)},(_,i)=>l[i*paso|0]).map(q=>[q[0],q[1],`${q[2][0]}. ${q[3]}`,q[5]])});
 k.vf=[];return k}
let CL="B";const usa=id=>{CL=PACKS[id]?id:"B";return PK(CL)};
const pctDe=(pag,id=CL)=>{const L=PK(id).pags;return L.filter(p=>p<=pag).length/L.length};
const pagDe=(pct,id)=>{const k=PK(id);return k.pags[Math.round(pct*k.pags.length)-1]??k.ini-1};
