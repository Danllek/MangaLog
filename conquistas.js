const G_={C:['Colecionador','M5 4h4v16H5zM10 4h4v16h-4zM15 6l4-1 1 14-4 1z'],A:['Aquisições','M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2'],L:['Leitura','M3 6c4-2 7-1 9 1 2-2 5-3 9-1v12c-4-2-7-1-9 1-2-2-5-3-9-1z'],D:['Dedicação','M12 4a8 8 0 100 16 8 8 0 000-16zm-1 3h2v5l4 2-1 2-5-3z'],O:['Organização','M3 6h7l2 2h9v11H3z']};
const RAR=[['Comum','#58cc02'],['Rara','#1cb0f6'],['Épica','#ce82ff'],['Lendária','#ffc800']];
function medalhas(){const O=db.obras,T=own(db.vols),R=unicos(lendo(db.vols)),F=R.filter(v=>v.fim).length,H=tempoDe()/3600,L=db.log||[];
 const inteira=(o,f)=>{const t=num(o.total),m=new Set(vols(o.id).filter(f).map(v=>v.numero)).size;return t>0&&m>=t},completa=o=>['nome','autor','editora','formato','sinopse','generos','total','capa'].every(k=>o[k]),um=b=>b?1:0;
 const r=[],add=(cat,desc,val,itens)=>itens.forEach(([n,m,rar,id])=>r.push({id:id||cat+desc+m,cat,n,desc:desc.replace('#',m.toLocaleString('pt-BR')),a:Math.min(val,m),m,rar}));
 add('C','Cadastre # obra(s)',O.length,[['Primeira obra',1,0],['Estante nascendo',10,0],['Colecionador dedicado',25,1],['Curador',50,2],['Biblioteca própria',100,3]]);
 add('C','Cadastre # volumes',db.vols.length,[['Acervo gigante',500,3]]);
 add('C','Tenha # variantes',T.filter(isVar).length,[['Caça-variantes',5,1]]);
 add('C','Tenha obras de # editoras',new Set(O.map(o=>o.editora).filter(Boolean)).size,[['Sem fronteiras',5,1]]);
 add('A','Adquira # volume(s)',T.length,[['Primeiro tesouro',1,0],['Sacola cheia',10,0],['Meia centena',50,1],['Centurião',100,2],['Mestre das prateleiras',250,3]]);
 add('A','Complete a aquisição de # obra(s)',O.filter(o=>inteira(o,v=>v.tenho!=='Não')).length,[['Série fechada',1,1],['Cinco de cinco',5,2]]);
 add('L','Conclua # leitura(s)',F,[['Última página',1,0],['Leitor frequente',10,0],['Devorador',50,2],['Lenda da leitura',100,3]]);
 add('L','Leia por inteiro # obra(s)',O.filter(o=>inteira(o,v=>v.fim)).length,[['Final alcançado',1,1]]);
 add('L','Leia # páginas',R.reduce((s,v)=>s+(v.fim?num(v.paginas):num(v.lidas)),0),[['Mil páginas',1000,0],['Dez mil páginas',10000,2]]);
 add('L','Avalie # leituras',R.filter(v=>v.nota).length,[['Crítico de plantão',10,1]]);
 add('D','Registre # sessão(ões)',L.filter(x=>x.tempo).length,[['Valendo o relógio',1,0],['Ritual de leitura',25,1]]);
 add('D','Acumule # hora(s) de leitura',Math.floor(H),[['Dez horas',10,1],['Cinquenta horas',50,2],['Cem horas',100,3]]);
 add('D','Faça uma sessão de # minutos',Math.floor(Math.max(0,...L.map(x=>x.tempo))/60),[['Maratona',60,1]]);
 add('O','Preencha autor, editora, formato, sinopse, gêneros, total e capa de uma obra',um(O.some(completa)),[['Ficha impecável',1,0]]);
 add('O','Tenha todos os volumes de uma obra cadastrados',um(O.some(o=>inteira(o,()=>1))),[['Nada faltando',1,0]]);
 add('O','Deixe todas as obras completas e os volumes adquiridos com capa e páginas',um(O.length&&O.every(completa)&&T.every(v=>v.capa&&num(v.paginas))),[['Coleção organizada',1,3]]);
 return r}
const colecao=()=>{const l=medalhas(),q=db.conq||{};return`<h2>${l.filter(c=>q[c.id]).length} de ${l.length} medalhas</h2>${Object.entries(G_).map(([k,[t,d]])=>`<h2>${t}</h2><div class="grid">${l.filter(c=>c.cat===k).map(c=>{const on=q[c.id],[rn,cor]=RAR[c.rar];return`<div class="box med${on?'':' trancada'}"><svg viewBox="0 0 48 56" aria-hidden="true"><path d="M12 36l-4 18 9-5 7 6 7-6 9 5-4-18" fill="${on?cor:'var(--line)'}"/><circle cx="24" cy="23" r="21" fill="${on?cor:'var(--line)'}" stroke="#0003" stroke-width="3"/><g transform="translate(12 11)"><path d="${d}" fill="#fff"/></g></svg><b>${c.n}</b><small>${rn}</small><small>${c.desc}</small>${bar(on?c.m:c.a,c.m)}<small>${on?'Desbloqueada em '+data(on):'Bloqueada: '+c.a+' de '+c.m}</small></div>`}).join('')}</div>`).join('')}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=db.vols.find(x=>x.id===b.dataset.id);
 if(a==='own'){if(v.tenho!=='Não')return desmarcar(v);v.tenho='Sim';delete v.slot;save();render();festa('Volume adquirido!')}
 if(a==='apagar'){apagar(v);save();$('#dlg').close();render()}
 if(a==='editler')editLer(v);
 if(a==='lerp'){if($('#dlg').open)$('#dlg').close();tab='Leitura';cur=null;vp=v.id;render()}});
views.Conquistas=()=>`<div class="chips">${[['col','Conquistas da Coleção'],['obr','Conquistas das Obras']].map(([k,t])=>`<button class="chip${cqa===k?' on':''}" data-a="cq" data-id="${k}">${t}</button>`).join('')}</div>${cqa==='col'?colecao():areaObras()}`;
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('div[role=button]')){e.preventDefault();e.target.click()}});
