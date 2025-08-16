// Tiny static server for local testing (no deps)
// Usage: node scripts/serve.js [port]
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = parseInt(process.argv[2], 10) || 5173;
const root = path.resolve(__dirname, '..');

const mime = {
  '.html':'text/html',
  '.js':'application/javascript',
  '.css':'text/css',
  '.json':'application/json',
  '.png':'image/png',
  '.jpg':'image/jpeg',
  '.svg':'image/svg+xml',
  '.wasm':'application/wasm'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/demos/phase-1-singlefile/index.html';
  const filePath = path.join(root, reqPath);
  fs.stat(filePath, (err, st) => {
    if (err) {
      res.writeHead(404); res.end('Not found'); return;
    }
    const finalPath = st.isDirectory() ? path.join(filePath, 'index.html') : filePath;
    fs.readFile(finalPath, (err, data) => {
      if (err) { res.writeHead(500); res.end('Server error'); return; }
      const ext = path.extname(finalPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });
});

server.listen(port, () => {
  console.log(`RB-338 server running at http://localhost:${port}`);
});
