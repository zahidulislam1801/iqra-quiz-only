/* IQRA service worker: offline app shell + push alerts. One worker for both (a site can have only one per scope). */
const VER='iq-v3', SHELL=['./','index.html','config.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER&&k.startsWith('iq-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
function timeout(ms){return new Promise((_,r)=>setTimeout(()=>r(new Error('t')),ms));}
async function netFirst(req,fallbackKey){const c=await caches.open(VER);try{const r=await Promise.race([fetch(req),timeout(4000)]);if(r&&r.ok)c.put(fallbackKey||req,r.clone());return r;}catch(e){const m=await c.match(fallbackKey||req,{ignoreSearch:true});if(m)return m;throw e;}}
async function swr(req){const c=await caches.open(VER),m=await c.match(req);const p=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r;}).catch(()=>m);return m||p;}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin===location.origin){
    if(q.mode==='navigate')return e.respondWith(netFirst(q,'index.html'));
    if(/\.(png|webp|jpg|svg|ico|webmanifest|woff2?)$/.test(u.pathname))return e.respondWith(caches.match(q).then(m=>m||swr(q)));
    return e.respondWith(netFirst(q));}
  if(u.hostname==='www.gstatic.com'&&u.pathname.indexOf('/firebasejs/')===0)return e.respondWith(swr(q));
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'||u.hostname==='cdnjs.cloudflare.com'||u.hostname==='cdn.jsdelivr.net')return e.respondWith(swr(q));
  /* Firestore, Auth, Drive, YouTube: never touched here (Firestore keeps its own offline cache) */});
/* ---- push (Firebase Cloud Messaging web push, data messages) ---- */
self.addEventListener('push',e=>{let p={};try{p=e.data?e.data.json():{};}catch(x){}
  const d=Object.assign({},p.data||{},p.notification||{}),title=d.title||'IQRA',opt={body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined,data:{url:d.url||'./'}};
  e.waitUntil(self.registration.showNotification(title,opt));});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus();}return self.clients.openWindow(url);}));});
