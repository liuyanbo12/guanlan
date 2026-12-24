const NAME='guanlan-v2.2.0',ASSETS=["./", "./index.html", "./icon-192.png", "./icon-512.png", "./atlas.png", "./manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('guanlan-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(!ASSETS.some(a=>new URL(a,self.registration.scope).pathname===u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(NAME);const old=await c.match(r,{ignoreSearch:true});
 if(old&&r.mode!=='navigate')return old;
 try{const fresh=await fetch(r);if(fresh.ok&&!fresh.redirected){await c.put(u.pathname,fresh.clone()).catch(()=>{});return fresh}return old||fresh}catch(e){return old||Response.error()}})())
});
