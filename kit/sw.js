// network-first, fall back to cache (so updates always arrive, offline still works)
const C="kit-v4";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","night.html","notebook.html","kit.css","kit.js","polin.css","manifest.json"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.headers.has("range"))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type==="basic"){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:false}).then(m=>m||caches.match(e.request,{ignoreSearch:true}))))});
