const isNum=n=>/^\d+$/.test(n);
const CAMPOS=['titulo','capa','paginas','obs','pago','capaPreco','aquisicao','recebimento'];
const vazio=v=>!CAMPOS.some(k=>v[k]);
const acima=o=>vols(o.id).filter(v=>isNum(v.numero)&&num(v.numero)>num(o.total)-esp(o));
const esp=o=>new Set(vols(o.id).filter(v=>!isNum(v.numero)).map(v=>v.numero)).size;
function slots(o){const t=Math.min(num(o.total)-esp(o),500);if(!num(o.total))return;
 db.vols=db.vols.filter(v=>!(v.obra===o.id&&v.slot&&v.tenho==='Não'&&vazio(v)&&!v.fim&&!v.lidas&&num(v.numero)>t));
 const h=new Set(vols(o.id).map(v=>num(v.numero)));for(let n=1;n<=t;n++)if(!h.has(n))db.vols.push({id:id(),obra:o.id,numero:String(n),tenho:'Não',slot:1,criado:Date.now()})}
function migrar(){if(!ok)return;db.obras.forEach(slots);save()}
function gravarVol(v,tempo){const i=db.vols.findIndex(x=>x.id===v.id),a=db.vols[i]||{},p=num(v.paginas);
 if(p&&num(v.lidas)>=p&&num(v.lidas)!==num(a.lidas)&&!v.fim)v={...v,fim:hoje(),inicio:v.inicio||hoje(),pausado:'Não'};
 if(!v.id)v={...v,id:id(),criado:Date.now()};
 if(tempo!==undefined||num(a.lidas)!==num(v.lidas)||(a.fim||'')!==(v.fim||''))(db.log||=[]).push({vol:v.id,quando:new Date().toISOString(),de:num(a.lidas),para:num(v.lidas),tempo:tempo||0,fim:v.fim&&!a.fim?1:0});
 i<0?db.vols.push(v):db.vols[i]=v;return v}
const concluir=v=>({...v,fim:hoje(),inicio:v.inicio||hoje(),lidas:v.paginas||v.lidas,pausado:'Não'});
function edit(kind,item){
 const isV=kind!=='obra',novo=!item.id;let capa=item.capa||'';
 const d={...item,sit:isV?(item.pausado==='Sim'&&!item.fim?'Pausado':st(item)):''},oid=isV?item.obra:item.id;
 const outras=[oid&&obra(oid),...(oid?vols(oid):[])].filter(x=>x&&x.capa&&x.id!==item.id);
 open_(`<h2>${isV?(novo?'Novo volume':esc(obra(item.obra).nome)+', vol. '+esc(item.numero)):novo?'Nova obra':'Editar obra'}</h2>
 <div id="drop"><div id="pv">${cover(capa,'Sem capa')}</div><div><label>Escolher imagem ou arrastar até aqui<input type="file" id="file" accept="image/*"></label>${outras.length?`<label>Usar capa de<select id="de"><option value="">Selecionar</option>${outras.map((x,i)=>`<option value="${i}">${esc(x.nome||'Vol. '+x.numero+' '+(x.variante||''))}</option>`).join('')}</select></label>`:''}<button id="rm">Remover capa</button></div></div>
 ${isV?G.map(([t,F],i)=>`<details name="g"${i?'':' open'}><summary>${t}</summary><div class="f">${fields(F,d)}</div></details>`).join(''):`<div class="f">${fields(FO,d)}</div>`}
 <p id="err" class="d"></p><div class="bar"><button class="p" id="ok">Salvar</button><button id="no">Cancelar</button>${novo?'':'<button class="d" id="del">Excluir</button>'}</div>`);
 const get=n=>$(`#dlg [name=${n}]`),err=t=>$('#err').textContent=t,pv=()=>$('#pv').innerHTML=cover(capa,'Sem capa');
 const img=f=>{if(!f)return;const im=new Image,r=new FileReader;r.onload=()=>im.src=r.result;im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,480/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);capa=c.toDataURL('image/jpeg',.78);pv()};im.onerror=()=>err('Imagem inválida.');r.readAsDataURL(f)};
 $('#file').onchange=e=>img(e.target.files[0]);const z=$('#drop');z.ondragover=e=>e.preventDefault();z.ondrop=e=>{e.preventDefault();img(e.dataTransfer.files[0])};
 if(isV){const auto=()=>{get('tenho').value=get('recebimento').value?'Sim':get('aquisicao').value?'A caminho':'Não'};get('aquisicao').onchange=get('recebimento').onchange=auto}
 if(outras.length)$('#de').onchange=e=>{if(e.target.value!==''){capa=outras[e.target.value].capa;pv()}};
 $('#rm').onclick=()=>{capa='';pv()};$('#no').onclick=()=>$('#dlg').close();
 const read=()=>{const o={...item,capa};(isV?FV:FO).forEach(([k])=>{if(k!=='sit')o[k]=get(k).value.trim()});return o};
 const commit=o=>{for(const k in LISTAS)if(o[k])incluir(k,o[k]);if(isV){delete o.slot;o=gravarVol(o)}else{o.id||=id();o.criado||=Date.now();const i=db.obras.findIndex(x=>x.id===o.id);i<0?db.obras.push(o):db.obras[i]=o;slots(o);if(novo)cur=o.id}
  save();$('#dlg').close();render();if(isV&&o.fim&&o.fim!==item.fim)festa('Mandou bem! Volume concluído.');
  if(!isV&&num(o.total)&&acima(o).length)say(acima(o).length+' volume(s) preenchido(s) acima do novo total foram preservados. Para apagar, abra cada um e use Excluir.')};
 $('#ok').onclick=()=>{let o=read();
  if(!isV)return o.nome?commit(o):err('Informe o nome da obra.');
  if(!o.numero||o.extra!=='Sim'&&vols(o.obra).some(v=>v.id!==o.id&&v.extra!=='Sim'&&String(v.numero)===o.numero&&!isVar(o)&&!isVar(v)))return err('Informe um número. Se ele já existe, marque como exemplar repetido.');
  if(o.tenho==='Não'&&item.id&&item.tenho!=='Não')return desmarcar(item);if(o.tenho==='Não'&&(o.aquisicao||o.recebimento))return err('Volume não adquirido não pode ter datas. Apague as datas.');if(o.tenho==='A caminho'&&o.recebimento)return err('Com data de recebimento o volume está em posse.');
  commit(o)};
 if(!novo)$('#del').onclick=e=>{const b=e.target;if(!b.dataset.s){b.dataset.s=1;b.textContent=isV?'Confirmar: apagar os dados':'Confirmar: excluir obra e volumes';return}
  if(isV){apagar(item,1);slots(obra(item.obra))}else{db.obras=db.obras.filter(o=>o.id!==item.id);db.vols=db.vols.filter(v=>v.obra!==item.id);cur=null}save();$('#dlg').close();render()};
}
function lote(o){open_(`<h2>Marcar como em posse</h2><div class="f"><label>Do volume<input id="a" type="number" min="1" value="1"></label><label>Até<input id="b" type="number" min="1" value="1"></label></div><div class="bar"><button class="p" id="ok">Marcar</button><button id="no">Cancelar</button></div>`);
 $('#no').onclick=()=>$('#dlg').close();$('#ok').onclick=()=>{const a=num($('#a').value),b=num($('#b').value);vols(o.id).forEach(v=>{const n=num(v.numero);if(v.tenho==='Não'&&n>=a&&n<=b){v.tenho='Sim';delete v.slot}});save();$('#dlg').close();render()}}
const fvs=new Set;let painel=false;
const iguais=v=>vols(v.obra).filter(x=>x.numero===v.numero);
const marca=v=>{const l=iguais(v);return l.length<2?(isVar(v)?v.variante:''):`${v.variante||'Padrão'}, exemplar ${l.findIndex(x=>x.id===v.id)+1} de ${l.length}`};
const GRUPOS={'Aquisição':['Adquiridos','Não adquiridos','Em posse','A caminho'],'Edição':['Edição padrão','Variantes','Números repetidos'],'Cadastro':['Sem informações']};
const filtrar=l=>l.filter(v=>Object.values(GRUPOS).every(g=>{const on=g.filter(k=>fvs.has(k));return!on.length||on.some(k=>FILTROS[k](v))}));
const capaObra=o=>`<span class="capa">${cover(o.capa,o.nome)}<button class="trof${db.conq?.[o.id+':platina']?' plat':''}" data-a="trof" data-id="${o.id}" aria-label="Conquistas de ${esc(o.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h4v3a4 4 0 01-4.3 4A5 5 0 0113 14.9V18h3v3H8v-3h3v-3.1A5 5 0 017.3 12 4 4 0 013 8V5h4zm-2 4v1a2 2 0 002 2V7zm12 0v3a2 2 0 002-2V7z"/></svg></button></span>`;
function filtros(){const n=fvs.size;return`<div class="bar"><button class="icone${n?' on':''}" data-a="painel" aria-expanded="${painel}" aria-label="Filtros${n?', '+n+' ativos':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>${n?`<span>${n}</span>`:''}</button>${n?`<small>${[...fvs].join(', ')}</small><button data-a="limpaf">Ver todos</button>`:''}</div>${painel?`<div class="box">${Object.entries(GRUPOS).map(([t,g])=>`<small>${t}</small><div class="chips">${g.map(k=>`<button class="chip${fvs.has(k)?' on':''}" aria-pressed="${fvs.has(k)}" data-a="fv" data-id="${k}">${fvs.has(k)?'✓ ':''}${k}</button>`).join('')}</div>`).join('')}</div>`:''}`}
const eds=new Set;
const FILTROS={'Edição padrão':v=>!isVar(v),Variantes:v=>isVar(v),'Números repetidos':v=>iguais(v).length>1,Adquiridos:v=>v.tenho!=='Não','Não adquiridos':v=>v.tenho==='Não','Em posse':v=>v.tenho==='Sim','A caminho':v=>v.tenho==='A caminho','Sem informações':vazio};
const chip=(a,v,on)=>`<button class="chip${on?' on':''}" data-a="${a}" data-id="${esc(v)}">${esc(v)}</button>`;
const nv=v=>`vol. ${esc(v.numero)}`;
