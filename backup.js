function validar(d){const ruim='Arquivo inválido ou incompleto. Nada foi alterado.';
 if(!d||!valid(d))return ruim;if((d.v||1)>FORMATO)return'Este backup é de uma versão mais nova. Atualize o MangaLog primeiro.';
 const ids=new Set;for(const x of[...d.obras,...d.vols]){if(!x||typeof x.id!=='string'||!/^[^"'<>&\s]+$/.test(x.id)||ids.has(x.id))return ruim;ids.add(x.id);if(x.capa&&!/^data:image\/[\w+.-]+;base64,[A-Za-z0-9+\/=]+$/.test(x.capa))return ruim}
 if(!d.obras.every(o=>typeof o.nome==='string')||!d.vols.every(v=>d.obras.some(o=>o.id===v.obra)))return ruim;
 if(!Object.values(d.conq||{}).every(x=>/^\d{4}-\d\d-\d\d$/.test(x)))return ruim;return''}
function baixar(nome,texto){const u=URL.createObjectURL(new Blob([texto],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download=nome;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
const envelope=dados=>JSON.stringify({app:'mangalog',formato:2,versao:VERSAO,exportado:new Date().toISOString(),dados});
const ultimo=()=>{try{return localStorage.getItem('mangalog-bkp')||''}catch(e){return''}};
function lembrar(){const u=ultimo(),velho=!u||(Date.now()-new Date(u))/864e5>30;$('#aviso').innerHTML=ok&&velho&&db.obras.length?'<button data-t="Ajustes">Hora de fazer um backup</button>':''}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='bkp'){baixar('mangalog-'+hoje()+'.json',envelope(pack(db)));try{localStorage.setItem('mangalog-bkp',hoje())}catch(x){}lembrar();render();say('Backup gerado. Confira a pasta de downloads.')}
 if(a==='copia'){const c=bd&&await pegar('copia');if(!c)return say('Ainda não há cópia automática.');baixar('mangalog-copia-anterior.json',envelope(JSON.parse(c)))}
 if(a==='rst'){try{await por('copia',JSON.stringify(pack(db)))}catch(x){return say('Não foi possível guardar os dados atuais. Restauração cancelada.')}db=atualizar(unpack(pendente));ok=true;migrar();await fila;lembrar();render();say('Backup restaurado.')}});
