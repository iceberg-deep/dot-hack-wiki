import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const port = Number(process.env.PORT || 4173);
const base = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const contentTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const relative = pathname.startsWith(base + '/') ? pathname.slice(base.length) : '';
  if (relative && !relative.endsWith('/') && !extname(relative)) {
    const query = new URL(req.url, 'http://localhost').search;
    res.writeHead(302, { Location: encodeURI(pathname) + '/' + query }).end();
    return;
  }
  let file = '';
  if (relative) file = resolve(root, '.' + relative, ...(relative.endsWith('/') ? ['index.html'] : []));
  if (file.startsWith(root + sep)) {
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(req.method === 'HEAD' ? undefined : body);
      return;
    } catch {}
  }
  res.writeHead(404, { 'Content-Type': contentTypes['.html'] });
  res.end(req.method === 'HEAD' ? undefined : await readFile(resolve(root, '404.html')).catch(() => 'Run npm run build first.'));
});

server.listen(port, '127.0.0.1', () => console.log(`Preview at http://127.0.0.1:${port}${base}/`));
