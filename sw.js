const C='ae-v5',S=['./','index.html','manifest.webmanifest','icon-v2.png','leao.png','pata.png','i1.png','i2.png','i3.png','i4.png','i5.png','i6.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
