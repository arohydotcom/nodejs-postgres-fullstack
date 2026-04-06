const http = require('http');
const fs = require('fs');
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', db: process.env.DATABASE_URL ? 'connected' : 'not configured' }));
  }
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(fs.readFileSync(__dirname + '/index.html'));
  }
  res.writeHead(404);
  res.end('Not found');
});
server.listen(PORT, () => console.log('Server on port ' + PORT));