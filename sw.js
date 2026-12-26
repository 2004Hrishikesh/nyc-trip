/* Keeps the guide working with no signal in the subway. Always asks for the newest version first. */
const C='nyc-next-3',F=['./','index.html','plan.js?v=2','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^nyc-next-/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/classic/.test(u.pathname))return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.url,k))}return r}).catch(()=>caches.match(e.request.url,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
