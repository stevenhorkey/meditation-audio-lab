import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname } from 'node:path';
const files = new Set(['index.html','manifest.webmanifest','sw.js','icon.svg','meditation.mp3','cue.mp3','apple-touch-icon.png','icon-512.png']);
const types = {'.html':'text/html; charset=utf-8','.webmanifest':'application/manifest+json','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.mp3':'audio/mpeg','.png':'image/png'};
createServer((req,res)=>{
  const path = new URL(req.url,'http://localhost').pathname;
  if(path === '/health') {res.writeHead(200); return res.end('ok');}
  const name = path === '/' ? 'index.html' : path.slice(1);
  if(!files.has(name)){res.writeHead(404);return res.end('Not found');}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  const file=resolve('public',name);
  let size;try{size=statSync(file).size;}catch{res.writeHead(404);return res.end('Not found');}
  const headers={'Content-Type':types[extname(file)],'Accept-Ranges':'bytes','Cache-Control':name.endsWith('.mp3')?'public, max-age=86400':'no-cache','X-Content-Type-Options':'nosniff'};
  let start=0,end=size-1,status=200;
  if(req.headers.range){
    const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end();}
    if(m[1]){start=Number(m[1]);if(m[2])end=Math.min(Number(m[2]),end);}
    else start=Math.max(0,size-Number(m[2]));
    if(start>end||start>=size){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end();}
    status=206;headers['Content-Range']=`bytes ${start}-${end}/${size}`;
  }
  headers['Content-Length']=end-start+1;
  res.writeHead(status,headers);
  if(req.method==='HEAD')return res.end();
  createReadStream(file,{start,end}).pipe(res);
}).listen(Number(process.env.PORT||8080),'0.0.0.0',()=>console.log('Audio Lab listening'));
