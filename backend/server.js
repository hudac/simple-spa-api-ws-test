const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', CORS_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    console.log('OPTIONS request');

    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/api/ping') {
    console.log('POST /api/ping');

    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      let payload;
      try {
        payload = JSON.parse(body || '{}');
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'invalid JSON' }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          message: 'pong',
          received: payload,
          timestamp: new Date().toISOString(),
        })
      );
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/pong') {
    console.log('GET /api/pong');

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        message: 'pong',
        timestamp: new Date().toISOString(),
      })
    );
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'not found' }));
});

const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  console.log('websocket client connected');

  const interval = setInterval(() => {
    ws.send(
      JSON.stringify({
        message: 'hello world',
        random: Math.random(),
        timestamp: new Date().toISOString(),
      })
    );
  }, 1000);

  ws.on('close', () => {
    clearInterval(interval);
    console.log('websocket client disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`backend listening on port ${PORT}`);
});
