const CACHE='audio-lab-v3';
const FILES=['/','/index.html','/manifest.webmanifest','/icon.svg','/meditation.mp3','/cue.mp3','/apple-touch-icon.png','/icon-512.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith('audio-lab-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const path=new URL(e.request.url).pathname;
 if(!FILES.includes(path))return;
 e.respondWith((async()=>{
  const cached=await caches.match(path);
  try { const online=await fetch(e.request); if(online.ok)return online; } catch {}
  const range=e.request.headers.get('range');
  if(range&&cached&&path.endsWith('.mp3')){
   const data=await cached.arrayBuffer(), size=data.byteLength;
   const m=/^bytes=(\d*)-(\d*)$/.exec(range);
   if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
   const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
   const end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
   if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
   return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1}});
  }
  if(cached)return cached;
  return fetch(e.request);
 })());
});
