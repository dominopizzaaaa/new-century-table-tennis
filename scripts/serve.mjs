import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.woff2':'font/woff2' };
const root = fileURLToPath(new URL('../dist', import.meta.url));
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
export function serve(port = 4173) {
  return new Promise((ready, reject) => {
    const server = createServer(async (req, res) => {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405,{Allow:'GET, HEAD'}).end();
      if (base && pathname === base) return res.writeHead(301, { Location: `${base}/` }).end();
      let code=200;
      let file;
      try {
        if (!pathname.startsWith(`${base}/`)) throw new Error('Outside project path');
        file = resolve(root, `.${decodeURIComponent(pathname.slice(base.length))}`);
        if (file !== root && !file.startsWith(`${root}${sep}`)) throw new Error('Outside build path');
        if ((await stat(file)).isDirectory()) file = resolve(file,'index.html');
        await stat(file);
      } catch { code=404; file=resolve(root,'404.html'); }
      try {
        const bytes=await readFile(file);
        res.writeHead(code, {'Content-Type':types[extname(file)] || 'application/octet-stream','Content-Length':bytes.length});
        res.end(req.method === 'HEAD' ? undefined : bytes);
      } catch { res.writeHead(404).end(); }
    });
    server.once('error',reject);
    server.listen(port,'127.0.0.1',()=>ready(server));
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server=await serve(Number(process.env.PORT || 4173));
  console.log(`Preview: http://localhost:${server.address().port}${base}/`);
}
