/* Keeps the guide working with no signal in the subway. Always asks for the newest version first. */
const C='nyc-next-13',F=['./','index.html','plan.js?v=10','manifest.webmanifest','tally.html','tally.js','tally-ui.js','tally.webmanifest','tally.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^nyc-next-/.test(n)&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/classic/.test(u.pathname))return;
 const slow=new Promise((_,no)=>setTimeout(no,3000));
 const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{const full=new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers});if(r.ok&&!r.redirected){const c=await caches.open(C);await c.put(e.request.url,full.clone())}return full});e.waitUntil(net.catch(()=>{}));
 const kept=()=>caches.match(e.request.url,{ignoreSearch:true}).then(r=>r||caches.match('index.html'));
 e.respondWith(Promise.race([net,slow]).catch(()=>kept().then(r=>r||net)))});
