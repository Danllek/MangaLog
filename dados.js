const KEY='mangalog-v1',$=s=>document.querySelector(s);
let db={v:1,obras:[],vols:[]},ok=true,tab='Estante',cur=null,q='',filtro='todas',ordem='nome',vista='grid';
const valid=d=>d&&Array.isArray(d.obras)&&Array.isArray(d.vols);
function pack(d){const L=['lidas','inicio','fim','pausado','hist','nota','notas'],leitura={};
 const vols=d.vols.map(v=>{const c={...v},r={};L.forEach(k=>{if(c[k]&&c[k].length!==0)r[k]=c[k];delete c[k]});if(Object.keys(r).length)leitura[c.id]=r;return c});return{...d,vols,leitura}}
function unpack(d){const{leitura,...r}=d;if(leitura)r.vols.forEach(v=>Object.assign(v,leitura[v.id]));return r}
const say=t=>$('#msg').textContent=t;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const hoje=()=>new Date().toLocaleDateString('sv');
const data=d=>d?d.split('-').reverse().join('/'):'';
const num=x=>Number(x)||0,money=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const vols=o=>db.vols.filter(v=>v.obra===o).sort((a,b)=>String(a.numero).localeCompare(String(b.numero),'pt',{numeric:true}));
const own=l=>l.filter(v=>v.tenho!=='Não'),lendo=l=>own(l),unicos=l=>[...l.reduce((m,v)=>{const k=v.obra+'|'+v.numero;if(!m.has(k)||v.fim&&!m.get(k).fim)m.set(k,v);return m},new Map).values()];
const isVar=v=>!!v.variante&&v.variante!=='Padrão';
const st=v=>v.fim?'Concluído':v.inicio||num(v.lidas)?'Em andamento':'Não iniciado';
const obra=i=>db.obras.find(o=>o.id===i);
const info=o=>{const a=own(vols(o.id)),t=num(o.total),n=new Set(a.map(v=>String(v.numero))).size;return{n,t,done:lendo(a).filter(v=>st(v)==='Concluído').length,comp:t>0&&n>=t}};
const cover=(c,t)=>`<div class="cv">${c?`<img src="${esc(c)}" alt="Capa de ${esc(t)}" onload="ajusta(this)">`:`<small>${esc(t)}</small>`}</div>`;
function ajusta(i){const r=i.naturalWidth/i.naturalHeight;i.style.objectFit=r>.6&&r<.74?'cover':'contain'}
const bar=(a,b)=>`<progress value="${a}" max="${b||1}"></progress>`;
const opt=(l,s)=>l.map(x=>{const[v,t]=[].concat(x);return`<option value="${v}"${v===s?' selected':''}>${t||v}</option>`}).join('');
