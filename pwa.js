function pwa(){if(!('serviceWorker'in navigator)||!location.protocol.startsWith('http'))return;
 const sw=navigator.serviceWorker,avisar=w=>{if(!sw.controller||$('#novo-app').firstChild)return;const b=document.createElement('button');b.className='p';b.textContent='Nova versão disponível: atualizar';b.onclick=()=>Object.keys(rasc).length?say('Salve as alterações antes de atualizar.'):w.postMessage('ativar');$('#novo-app').appendChild(b)};
 sw.register('sw.js').then(r=>{if(r.waiting)avisar(r.waiting);r.onupdatefound=()=>{const w=r.installing;w.onstatechange=()=>{if(w.state==='installed')avisar(w)}}});
 const tinha=!!sw.controller;sw.oncontrollerchange=()=>{if(tinha)location.reload()}}
