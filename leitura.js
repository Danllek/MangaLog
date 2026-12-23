views.Leitura=()=>{const todos=lendo(db.vols).filter(v=>obra(v.obra));if(!todos.length)return'<p>Adquira um volume para acompanhar a leitura.</p>';
 const at=todos.filter(v=>st(v)==='Em andamento'||sessao?.vol===v.id).sort((a,b)=>(sessao?.vol===b.id)-(sessao?.vol===a.id));
 const ult=v=>(db.log||[]).filter(x=>x.vol===v.id).pop()?.quando||v.fim||'';
 let l=todos.filter(v=>(!pref.sit||st(v)===pref.sit)&&(!pref.ed||v.obra===pref.ed)).sort(pref.ordem==='prog'?(a,b)=>pct(b)-pct(a):pref.ordem==='rec'?(a,b)=>ult(b).localeCompare(ult(a)):ordNum);
 const gr=db.obras.map(o=>[o,l.filter(v=>v.obra===o.id)]).filter(x=>x[1].length).sort((a,b)=>a[0].nome.localeCompare(b[0].nome));
 const sel=(k,a)=>`<select data-pref="${k}">${opt(a,pref[k])}</select>`;
 return`<h2>Lendo agora</h2>${at.length?`<div class="lg">${at.map(v=>`<div><b>${esc(obra(v.obra).nome)}</b>${cartao(v)}</div>`).join('')}</div>`:'<p>Nada em andamento. Abra um volume para começar.</p>'}
 <div class="bar">${sel('sit',[['','Todas as situações'],'Não iniciado','Em andamento','Concluído'])}${sel('ed',[['','Todas as obras'],...db.obras.map(o=>[o.id,esc(o.nome)])])}${sel('ordem',[['obra','Por número'],['prog','Maior progresso'],['rec','Lidos recentemente']])}<button data-a="lv">${pref.vista==='grid'?'Lista':'Grade'}</button></div>
 ${gr.map(([o,v])=>`<details class="box" data-o="${o.id}"${abertas.has(o.id)||pref.ed||pref.sit?' open':''}><summary>${esc(o.nome)}: ${todos.filter(x=>x.obra===o.id&&x.fim).length}/${todos.filter(x=>x.obra===o.id).length} lidos</summary><div class="${pref.vista==='grid'?'lg':'list'}">${v.map(cartao).join('')}</div></details>`).join('')||'<p>Nenhum volume com esses filtros.</p>'}
 <details class="box"><summary>Histórico de sessões e alterações</summary>${logHtml((db.log||[]).slice(-100))}</details>`};
