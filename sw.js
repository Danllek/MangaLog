const V='mangalog-1.0.0',ARQ=['./', 'index.html', 'manifest.webmanifest', 'css/estilo.css', 'icones/192.png', 'icones/512.png', 'js/versao.js', 'js/dados.js', 'js/armazenamento.js', 'js/migracoes.js', 'js/campos.js', 'js/volumes.js', 'js/estante.js', 'js/comum.js', 'js/volume-pagina.js', 'js/leitura.js', 'js/estatisticas.js', 'js/conquistas.js', 'js/backup.js', 'js/pwa.js', 'js/app.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mangalog-')&&n!==V&&n!=='mangalog-fontes').map(n=>caches.delete(n))))));
self.addEventListener('message',e=>{if(e.data==='ativar')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin)e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)));
 else if(u.hostname.startsWith('fonts.'))e.respondWith(caches.open('mangalog-fontes').then(c=>c.match(r).then(x=>x||fetch(r).then(y=>{c.put(r,y.clone());return y}))))});
