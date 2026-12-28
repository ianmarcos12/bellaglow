// Guarda o site no aparelho para ele abrir sem internet.
// Com internet, sempre pega a versão nova primeiro. O banco de dados nunca passa por aqui.
const CACHE='bellaglow-1';
const ARQUIVOS=['./','index.html','config.js','logo.png','marca.png','icone.png','icone-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(CACHE).then(c=>c.put(u.pathname,copia))}
    return r;
  }).catch(async()=>(await caches.match(e.request,{ignoreSearch:true}))||caches.match('./')));
});
