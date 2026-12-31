const C='moneybook-12',F=['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'intro.png', 'f-anek-latin.woff2', 'f-poppins.woff2', 'f-playfair-display.woff2', 'f-jetbrains-mono.woff2', 'f-caveat.woff2', 'f-bebas-neue.woff2', 'f-comic-neue.woff2', 'f-lora.woff2', 'f-press-start-2p.woff2', 'f-michroma.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('moneybook-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
