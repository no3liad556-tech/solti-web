// Reparte el libro segun los dias que faltan. Lo usan la app del alumno y el panel.
const isoD=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`;
const aFecha=f=>{const [y,m,d]=f.split("-").map(Number);return new Date(y,m-1,d)};
const masDias=n=>{const d=new Date;d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return d};
const diasHasta=f=>Math.round((aFecha(f)-masDias(0))/864e5);
const fechaLarga=f=>aFecha(f).toLocaleDateString("es-CL",{weekday:"long",day:"numeric",month:"long"});
// pag: ultima pagina leida. n: dias de estudio que quedan antes del examen. id: clase de licencia
function planear(pag,n,id=CL){
 const k=PK(id),L=k.pags.filter(p=>p>pag),rest=L.length;if(!rest)return{e:[],per:0,pr:Math.max(0,n)};
 if(n<=0)return{e:[[L[0],L[rest-1]]],per:rest,pr:0};
 const libres=n>=10?3:n>=5?2:n>=3?1:0,per=Math.max(k.min,Math.ceil(rest/Math.max(1,n-libres))),e=[];
 for(let i=0;i<rest;i+=per)e.push([L[i],L[Math.min(rest,i+per)-1]]);
 if(e.length>1&&(rest%per||per)<=k.min/2){const u=e.pop();e.at(-1)[1]=u[1]}
 return{e,per,pr:n-e.length}}
// "6 a 11", o "226 a 233 y 275 a 278" cuando hay paginas de otro tipo de transporte entremedio
const tramo=(a,b,id=CL)=>{const s=[];PK(id).pags.filter(p=>p>=a&&p<=b).forEach(p=>{const u=s.at(-1);u&&u[1]==p-1?u[1]=p:s.push([p,p])});return s.map(([x,y])=>x==y?x:`${x} a ${y}`).join(", ").replace(/, ([^,]*)$/," y $1")};
const ritmo=per=>per<=8?"Ritmo tranquilo":per<=15?"Ritmo exigente":"Ritmo muy alto";
const resumen=(pag,n,id=CL)=>{const P=planear(pag,n,id);if(!P.e.length)return "Ya terminó el material: todo el tiempo queda para simulacros.";return `${P.per} ${P.per==1?"página":"páginas"} al día${P.pr>0?` y ${P.pr} ${P.pr==1?"día":"días"} de repaso`:""}. ${ritmo(P.per)}${P.per>15?": conviene buscar una fecha más adelante":""}.`};
const temaDe=(a,b,id=CL)=>{const k=PK(id),L=k.pags.filter(p=>p>=a&&p<=b),en=(l,p)=>l.filter(x=>x[0]<=p).at(-1)[1],unicos=l=>[...new Set(L.map(p=>en(l,p)))];
 if(L.length<10){const c={};L.forEach(p=>{const t=en(k.temas,p);c[t]=(c[t]||0)+1});return Object.entries(c).sort((x,y)=>y[1]-x[1])[0][0]}
 const l=unicos(k.partes);return l.map((t,i)=>i?t[0].toLowerCase()+t.slice(1):t).join("; ")};
// Calendario pequeno. onElige recibe la fecha tocada
function calendario(el,valor,onElige){
 const hoy0=masDias(0),v=valor?aFecha(valor):masDias(28);let y=v.getFullYear(),m=v.getMonth(),sel=valor;
 const pinta=foco=>{const ini=new Date(y,m,1),hueco=(ini.getDay()+6)%7,tot=new Date(y,m+1,0).getDate(),atras=y>hoy0.getFullYear()||m>hoy0.getMonth(),nom=ini.toLocaleDateString("es-CL",{month:"long",year:"numeric"});
  el.className="cal";el.innerHTML=`<div class="cm"><button type="button" data-n="-1" aria-label="Mes anterior" ${atras?"":"disabled"}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b aria-live="polite">${nom}</b><button type="button" data-n="1" aria-label="Mes siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="cd">${["lu","ma","mi","ju","vi","sá","do"].map(d=>`<span>${d}</span>`).join("")}${"<i></i>".repeat(hueco)}${Array.from({length:tot},(_,k)=>{const d=new Date(y,m,k+1),f=isoD(d);return `<button type="button" data-f="${f}" ${d<=hoy0?"disabled":""} aria-pressed="${f==sel}" aria-label="${fechaLarga(f)}">${k+1}</button>`}).join("")}</div>`;
  el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{m+=+b.dataset.n;if(m<0){m=11;y--}if(m>11){m=0;y++}const n=b.dataset.n;pinta();el.querySelector(`[data-n="${n}"]:not(:disabled)`)?.focus()});
  el.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{sel=b.dataset.f;el.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x==b));onElige(sel)})};pinta()}
