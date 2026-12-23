const abertas=new Set;
function indicadores(){const V=db.vols,T=own(V),R=unicos(lendo(V)),F=R.filter(v=>v.fim),P=v=>v.fim?num(v.paginas)||num(v.lidas):num(v.lidas),inv=v=>num(v.pago)+num(v.frete),um=()=>1,pg=T.filter(v=>num(v.pago));
 const S=(l,f)=>l.reduce((s,v)=>s+f(v),0);
 return{obras:['Obras',db.obras.length,V,um],cad:['Volumes cadastrados',V.length,V,um],adq:['Adquiridos',T.length,T,um],posse:['Em posse',V.filter(FILTROS['Em posse']).length,V.filter(FILTROS['Em posse']),um],cam:['A caminho',V.filter(FILTROS['A caminho']).length,V.filter(FILTROS['A caminho']),um],nao:['Não adquiridos',V.length-T.length,V.filter(v=>v.tenho==='Não'),um],
 lid:['Volumes lidos',F.length,F,um],pct:['Coleção lida',(R.length?Math.round(F.length/R.length*100):0)+'%',F,um],pgl:['Páginas lidas',S(R,P),R.filter(P),P],pgt:['Páginas cadastradas',S(V,v=>num(v.paginas)),V.filter(v=>num(v.paginas)),v=>num(v.paginas)],
 tempo:['Tempo de leitura',dur(tempoDe()),V.filter(v=>tempoDe(v.id)),v=>tempoDe(v.id),dur],inv:['Valor investido, com frete',money(S(T,inv)),T.filter(inv),inv,money],capa:['Soma dos preços de capa',money(S(T,v=>num(v.capaPreco))),T.filter(v=>num(v.capaPreco)),v=>num(v.capaPreco),money],med:['Média por exemplar pago',money(pg.length?S(pg,inv)/pg.length:0),pg,inv,money]}}
function graf(t,l,chave,f,fmt=String,cron){const m={};l.forEach(v=>{const k=chave(v);if(k)m[k]=(m[k]||0)+f(v)});const e=Object.entries(m).sort(cron?(a,b)=>a[0].localeCompare(b[0]):(a,b)=>b[1]-a[1]),x=Math.max(1,...e.map(y=>y[1]));return e.length?`<div class="box"><h2>${t}</h2>${e.map(([k,n])=>`<small>${esc(k)}: ${fmt(n)}</small>${bar(n,x)}`).join('')}</div>`:''}
const porObra=v=>obra(v.obra)?.nome,porEd=v=>obra(v.obra)?.editora||'Sem editora';
function detalhe(k){const[t,total,l,f,fmt]=indicadores()[k];
 open_(`<h2>${t}: ${total}</h2>${graf('Por obra',l,porObra,f,fmt)}${graf('Por editora',l,porEd,f,fmt)}${graf('Por mês de aquisição',l,v=>v.aquisicao?.slice(0,7),f,fmt,1)}
 <details class="box"><summary>Lista (${l.length})</summary>${l.filter(v=>obra(v.obra)).map(v=>`<button class="linha" data-a="${['lid','pct','pgl','tempo'].includes(k)?'lerp':'vp'}" data-id="${v.id}">${esc(nome(v))}<small>${(fmt||String)(f(v))===String(1)?(['lid','pct'].includes(k)?st(v):v.tenho==='Não'?'Não adquirido':'Adquirido'):(fmt||String)(f(v))}</small></button>`).join('')||'<p>Sem itens.</p>'}</details><button class="p" data-a="fechar">Fechar</button>`)}
views['Estatísticas']=()=>{const I=indicadores(),R=unicos(lendo(db.vols)),n=parseInt(I.pct[1]);
 const g=(t,ks)=>`<h2>${t}</h2><div class="grid">${ks.map(k=>`<button class="box tile" data-a="det" data-id="${k}"><span class="n">${I[k][1]}</span>${I[k][0]}</button>`).join('')}</div>`;
 return`<button class="box hero" data-a="det" data-id="pct"><span class="ring" style="--p:${n}"><b>${n}%</b></span><span>${I.lid[1]} de ${R.length} volumes adquiridos lidos</span></button>${g('Coleção',['obras','cad','adq','posse','cam','nao'])}${g('Leitura',['lid','pgl','pgt','tempo'])}${g('Dinheiro',['inv','capa','med'])}
 ${graf('Adquiridos por editora',own(db.vols),porEd,()=>1)}${graf('Aquisições por mês',own(db.vols),v=>v.aquisicao?.slice(0,7),()=>1,String,1)}${graf('Conclusões por mês',R,v=>v.fim?.slice(0,7),()=>1,String,1)}`};
function relogioBarra(){const v=sessao&&db.vols.find(x=>x.id===sessao.vol);if(sessao&&!v){sessao=null;grava('mangalog-sessao',null)}$('#sessao').innerHTML=v?`<button class="p" data-a="lerp" data-id="${v.id}">${sessao.desde?'Lendo':'Pausado'}: ${esc(nome(v))} <span id="rel2">${sessao.livre?'':dur(seg())}</span></button>`:''}
setInterval(()=>{if(sessao?.desde&&!sessao.livre){const a=$('#rel'),b=$('#rel2');if(a&&vp===sessao.vol)a.textContent=dur(seg());if(b)b.textContent=dur(seg())}},1000);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-t]');if(!b)return;if(b.dataset.t){vp=null;return render()}
 const a=b.dataset.a,i=b.dataset.id,v=db.vols.find(x=>x.id===i);
 if(a==='zm')passo(+i);if(a==='vp'){if($('#dlg').open)$('#dlg').close();vp=i;render();window.scrollTo?.(0,0)}if(a==='sair'){vp=null;render()}
 if(a==='det')detalhe(i);if(a==='fechar')$('#dlg').close();
 if(a==='lv'){pref.vista=pref.vista==='grid'?'list':'grid';grava('mangalog-leitura',pref);render()}
 if(a==='play'&&!sessao){const x=db.vols.find(x=>x.id===vp);if(x.fim)return say('Volume já concluído. Use Editar informações e Reler para começar de novo.');gravarVol({...x,inicio:x.inicio||hoje(),pausado:'Não'});sessao={vol:vp,desde:Date.now(),acum:0,livre:i==='livre'};save();grava('mangalog-sessao',sessao);render()}
 if(a==='pausa'){sessao.acum=seg()*1000;sessao.desde=sessao.desde?null:Date.now();grava('mangalog-sessao',sessao);render()}
 if(a==='encerrar'){const x=db.vols.find(x=>x.id===sessao.vol),n=num($('#parou').value);if(n<0||num(x.paginas)&&n>num(x.paginas))return say('Página fora do intervalo do volume.');const r=gravarVol({...x,lidas:String(n)},seg());sessao=null;grava('mangalog-sessao',null);save();render();if(r.fim&&!x.fim)festa('Mandou bem! Volume concluído.')}});
document.addEventListener('change',e=>{const k=e.target.dataset?.pref;if(k){pref[k]=e.target.value;grava('mangalog-leitura',pref);render()}});
document.addEventListener('toggle',e=>{const o=e.target.dataset?.o;if(o)e.target.open?abertas.add(o):abertas.delete(o)},true);
document.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const d={'+':10,'=':10,'-':-10,'0':0}[e.key];if(d!==undefined){e.preventDefault();passo(d)}});
document.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();passo(e.deltaY<0?10:-10)}},{passive:false});
zoomar(zoom);
