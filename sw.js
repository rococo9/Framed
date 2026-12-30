const APP=['./','index.html','manifest.json','icon.png','icon192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('frame-app-v2').then(c=>c.addAll(APP))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
