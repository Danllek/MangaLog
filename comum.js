const ler=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},grava=(k,x)=>{try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}};
let zoom=ler('mangalog-zoom',100),pref=ler('mangalog-leitura',{vista:'grid',sit:'',ed:'',ordem:'obra'}),sessao=ler('mangalog-sessao',null),vp=null;
function zoomar(n){zoom=n?Math.min(160,Math.max(70,n)):100;document.documentElement?.style.setProperty('zoom',zoom/100);document.documentElement?.style.setProperty('--z',zoom/100);grava('mangalog-zoom',zoom)}
const passo=d=>{zoomar(d?zoom+d:0);if(tab==='Ajustes')render()};
const selo=v=>{const n=v.tenho==='Não';return`<span class="capa">${cover(v.capa,'Vol. '+v.numero)}<button class="sel ${n?'off':'on'}" data-a="own" data-id="${v.id}" aria-pressed="${!n}" aria-label="${n?'Marcar como adquirido':'Desmarcar aquisição'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n?'M7 7l10 10M17 7L7 17':'M5 13l4 4L19 7'}"/></svg></button></span>`};
const pct=v=>v.fim?100:num(v.paginas)?Math.min(100,Math.round(num(v.lidas)/num(v.paginas)*100)):0;
const dur=s=>`${Math.floor(s/3600)}h ${String(Math.floor(s/60)%60).padStart(2,'0')}min ${String(Math.floor(s%60)).padStart(2,'0')}s`;
const seg=()=>sessao?Math.floor((sessao.acum+(sessao.desde?Date.now()-sessao.desde:0))/1000):0;
const tempoDe=id=>(db.log||[]).filter(x=>!id||x.vol===id).reduce((s,x)=>s+x.tempo,0);
const nome=v=>`${obra(v.obra).nome}, vol. ${v.numero}`;
const ordNum=(a,b)=>String(a.numero).localeCompare(String(b.numero),'pt',{numeric:true});
const logHtml=l=>l.slice().reverse().map(x=>{const v=db.vols.find(v=>v.id===x.vol);return v&&obra(v.obra)?`<p><b>${new Date(x.quando).toLocaleString('pt-BR')}</b> ${esc(nome(v))}<small>Página ${x.de} → ${x.para} (${x.para-x.de} nesta sessão)${x.tempo?', '+dur(x.tempo):''}${x.fim?', concluído':''}</small></p>`:''}).join('')||'<p>Nenhum registro ainda.</p>';
const controles=v=>v.fim?'':`<button data-a="mais" data-id="${v.id}">+10</button><input type="number" min="0" data-pg="${v.id}" value="${num(v.lidas)}" aria-label="Páginas lidas" style="width:88px"><button data-a="fim" data-id="${v.id}">Concluir</button>`;
const cartao=v=>`<div class="box lc"><div role="button" tabindex="0" data-a="vp" data-id="${v.id}" aria-label="Abrir ${esc(nome(v))}">${selo({...v,capa:v.capa||obra(v.obra).capa})}</div><div><b>Vol. ${esc(v.numero)}</b>${marca(v)?`<small class="marca">${esc(marca(v))}</small>`:''}<small>${st(v)}${v.pausado==='Sim'&&!v.fim?' (pausado)':''}${v.tenho==='A caminho'?', a caminho':''}</small>${bar(pct(v),100)}<small>${pct(v)}%: ${v.fim?num(v.paginas)||num(v.lidas):num(v.lidas)}/${num(v.paginas)||'?'} páginas</small><div class="bar">${controles(v)}</div></div></div>`;
