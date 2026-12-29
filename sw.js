var CACHE='tgh-k9-v6';
var FILES=['.','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'});}));}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('tgh-k9-')===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.url.includes('googleapis.com')||e.request.url.includes('firebase')||
     e.request.url.includes('gstatic.com')||e.request.url.includes('emailjs.com')||
     e.request.url.includes('jsdelivr.net')||e.request.url.includes('cloudflare')){return;}
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));
});
