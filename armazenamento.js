// Dados no IndexedDB. A cópia antiga do localStorage é lida uma vez e nunca apagada.
let rev=0,bd=null,fila=Promise.resolve(),falha='';
const abrir=()=>new Promise((s,n)=>{const r=indexedDB.open('mangalog',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
const pegar=k=>new Promise((s,n)=>{const r=bd.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>s(r.result);r.onerror=()=>n(r.error)});
const por=(k,v)=>new Promise((s,n)=>{const t=bd.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=s;t.onerror=t.onabort=()=>n(t.error)});
// grava só se nenhuma outra janela gravou depois que esta abriu
const escrever=json=>new Promise((s,n)=>{const t=bd.transaction('kv','readwrite'),o=t.objectStore('kv'),g=o.get('rev');let outra=false;g.onsuccess=()=>{if((g.result||0)!==rev){outra=true;return}o.put(json,'dados');o.put(rev+1,'rev')};t.oncomplete=()=>{if(outra)return n('outra');rev++;s()};t.onerror=t.onabort=()=>n(t.error)});
function save(){if(!ok)return say(falha);say('');const json=JSON.stringify(pack(db));fila=fila.then(()=>escrever(json)).catch(e=>{if(e==='outra'){ok=false;falha='O MangaLog foi alterado em outra janela. Recarregue a página antes de continuar.';say(falha)}else say('Não foi possível gravar a última alteração. Exporte um backup em Ajustes.')});return fila}
async function carregar(){try{bd=await abrir();rev=await pegar('rev')||0;const s=await pegar('dados')||localStorage.getItem(KEY);
 if(!s){db={v:FORMATO,obras:[],vols:[],log:[],conq:{},listas:{}};return}
 const x=JSON.parse(s);if(!valid(x))throw 0;
 if((x.v||1)>FORMATO){db=unpack(x);ok=false;falha='Seus dados são de uma versão mais nova do MangaLog. Atualize o app. Nada será gravado.';return}
 if((x.v||1)<FORMATO)await por('copia',s);db=atualizar(unpack(x))}
 catch(e){ok=false;falha='Não foi possível ler os dados salvos. Nada será gravado. Não limpe os dados do navegador.'}}
