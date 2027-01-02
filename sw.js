const C='omr-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
self.addEventListener('push',e=>{let d={};try{const j=e.data.json();d=j.data||j.notification||{}}catch(x){}
e.waitUntil(self.registration.showNotification(d.title||'OMR Adda',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'omr'+(d.id||''),renotify:true,vibrate:[200,100,200]}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
