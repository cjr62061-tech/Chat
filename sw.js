const CACHE="cjr-hub-v1";
const FILES=["./","./index.html","./privacy.html","./terms.html",
"./about.html","./help.html","./contact.html",
"./manifest.json","./CJR-hub.png"];
self.addEventListener("install",e=>{
e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{
e.waitUntil(caches.keys().then(keys=>Promise.all(
keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim()));});
self.addEventListener("fetch",e=>{
e.respondWith(fetch(e.request).then(res=>{
const copy=res.clone();
caches.open(CACHE).then(c=>c.put(e.request,copy));
return res;}).catch(()=>caches.match(e.request)));});