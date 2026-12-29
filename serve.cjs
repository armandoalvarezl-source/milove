const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const publicFiles = new Set(require('./public-files.json'));
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); res.end(); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
  if (!publicFiles.has(path.relative(root, file).split(path.sep).join('/'))) { res.writeHead(404); res.end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); res.end(); return; }
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Story-Project', 'mi-historia-legado');
    res.setHeader('Content-Type', { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg' }[path.extname(file).toLowerCase()] || 'application/octet-stream');
    res.end(data);
  });
}).listen(4180, '127.0.0.1', () => console.log('Vista previa: http://127.0.0.1:4180'));
