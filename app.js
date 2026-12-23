let pendente;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=b.dataset.id,v=db.vols.find(x=>x.id===i);
 if(a==='fv'){fvs.has(i)?fvs.delete(i):fvs.add(i);render()}if(a==='painel'){painel=!painel;render()}if(a==='limpaf'){fvs.clear();render()}if(a==='ed'){eds.has(i)?eds.delete(i):eds.add(i);render()}
 if(a==='mais'){const n=num(v.lidas)+10;gravarVol({...v,pausado:'Não',inicio:v.inicio||hoje(),lidas:String(v.paginas?Math.min(n,num(v.paginas)):n)});save();render()}
 if(a==='fim'){gravarVol(concluir(v));save();render();festa('Mandou bem! Volume concluído.')}
});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.dataset?.pg){const v=db.vols.find(x=>x.id===t.dataset.pg),n=Math.max(0,num(t.value));gravarVol({...v,pausado:'Não',inicio:v.inicio||hoje(),lidas:String(v.paginas?Math.min(n,num(v.paginas)):n)});save();render()}
 if(t.id==='arq'&&t.files[0]){let d;try{const j=JSON.parse(await t.files[0].text());d=j.dados||j}catch(x){}
  const erro=validar(d);if(erro)return say(erro);
  pendente=d;say('');$('#conf').innerHTML=`<p>O arquivo tem ${d.obras.length} obras e ${d.vols.length} volumes. Restaurar substitui os dados atuais.</p><button class="d" data-a="rst">Confirmar restauração</button>`}});
const IC={Estante:'M4 4h4v16H4zM10 4h4v16h-4zM16 6l4-1 2 15-4 1z',Leitura:'M2 5c4-2 7-1 9 1v14c-2-2-5-3-9-1zM22 5c-4-2-7-1-9 1v14c2-2 5-3 9-1z','Estatísticas':'M4 11h4v10H4zM10 3h4v18h-4zM16 8h4v13h-4z',Conquistas:'M6 3h12v5a6 6 0 01-5 5.900V17h3v4H8v-4h3v-3.100A6 6 0 016 8z',Ajustes:'M3 5h11v3H3zM17 4h4v5h-4zM3 16h4v3H3zM10 15h11v5H10z'};
let tempo;function festa(t,c){$('#toast').textContent=t;$('#toast').className=c||'';clearTimeout(tempo);tempo=setTimeout(()=>$('#toast').textContent='',2800)}
function render(){$('#nav').innerHTML=['Estante','Leitura','Conquistas','Estatísticas','Ajustes'].map(t=>`<button data-t="${t}" class="${t===tab?'on':''}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="${({Estante:'#1cb0f6',Leitura:'#58cc02','Estatísticas':'#ff9600',Ajustes:'#ce82ff',Conquistas:'#ffc800'})[t]}"><path d="${IC[t]}"/></svg>${t}</button>`).join('');const x=vp&&db.vols.find(x=>x.id===vp);$('#app').innerHTML=x?pagina(x):views[tab]();restaurar();relogioBarra();checar();document.querySelector('#nothing')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-t]');if(!b)return;if(b.dataset.t){tab=b.dataset.t;cur=null;return render()}
 const a=b.dataset.a,i=b.dataset.id,v=db.vols.find(x=>x.id===i);
 if(a==='open'){cur=i;render()}if(a==='back'){cur=null;render()}if(a==='vista'){vista=vista==='grid'?'list':'grid';render()}
 if(a==='no')edit('obra',{});if(a==='eo')edit('obra',obra(cur));if(a==='nv')edit('vol',{obra:cur,tenho:'Sim',editora:obra(cur).editora,formato:obra(cur).formato});
 if(a==='lote')lote(obra(cur));if(a==='ev')edit('vol',v);if(a==='ler')edit('ler',v);
 if(a==='add'){incluir(lista,$('#novo').value.trim());save();render()}
 if(a==='tirar'){db.listas[lista]=db.listas[lista].filter(x=>x!==i);save();render()}
 if(a==='exp'){const t=$('#bk');t.value=JSON.stringify(db);t.select();navigator.clipboard?.writeText(t.value).then(()=>say('Backup copiado.'),()=>say('Selecione o texto e copie.'))}
 if(a==='rest'){let d;try{d=JSON.parse($('#bk').value)}catch(e){}if(!valid(d))return say('Backup inválido: cole o texto completo exportado pelo MangaLog.');
  if(!b.dataset.s){b.dataset.s=1;b.textContent='Confirmar: substituir todos os dados';return}db=d;ok=true;save();b.textContent='Restaurar backup';delete b.dataset.s;say('Backup restaurado.')}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const p=e.target.selectionStart;render();$('#q').focus();try{$('#q').setSelectionRange(p,p)}catch(x){}}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='lista'){lista=t.value;render()}
 if(t.dataset?.l&&t.value==='__novo'){const n=document.createElement('input');n.name=t.name;n.placeholder='Digite a nova opção';t.replaceWith(n);n.focus()}
 if(t.id==='filtro'){filtro=t.value;render()}if(t.id==='ordem'){ordem=t.value;render()}if(t.id==='imp'&&t.files[0])t.files[0].text().then(x=>$('#bk').value=x)});
async function iniciar(){await carregar();migrar();render();if(!ok)say(falha);lembrar();navigator.storage?.persist?.();pwa()}
iniciar();
