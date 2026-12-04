var CACHE='yt-hub-v12',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(k){return Promise.all(FILES.map(function(f){return k.add(f).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(l){return Promise.all(l.filter(function(n){return n.indexOf('yt-hub-')===0&&n!==CACHE}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(CACHE).then(function(k){return k.put(e.request,c)}))}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||Response.error()})}));
});
