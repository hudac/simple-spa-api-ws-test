const output = document.getElementById('output');
const pingBtn = document.getElementById('ping-btn');
const pongBtn = document.getElementById('pong-btn');
const wsBtn = document.getElementById('ws-btn');
const getWsBtn = document.getElementById('get-ws-btn');
const postWsBtn = document.getElementById('post-ws-btn');

let socket = null;

function log(line) {
  output.textContent += `[${new Date().toLocaleTimeString()}] ${line}\n`;
  output.scrollTop = output.scrollHeight;
}

// Returns true if the request succeeded with a 2xx status.
async function postPing() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/ping`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'ping' }),
    });
    const data = await res.json();
    log(`POST /api/ping -> ${res.status} ${JSON.stringify(data)}`);
    return res.ok;
  } catch (err) {
    log(`POST /api/ping failed: ${err.message}`);
    return false;
  }
}

async function getPong() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/pong`);
    const data = await res.json();
    log(`GET /api/pong -> ${res.status} ${JSON.stringify(data)}`);
    return res.ok;
  } catch (err) {
    log(`GET /api/pong failed: ${err.message}`);
    return false;
  }
}

function toggleWebSocket() {
  if (socket) {
    socket.close();
    return;
  }

  socket = new WebSocket(`${WS_BASE_URL}/ws`);

  socket.addEventListener('open', () => {
    log('websocket connected');
    wsBtn.textContent = 'Stop WebSocket';
  });

  socket.addEventListener('message', (event) => {
    log(`ws message: ${event.data}`);
  });

  socket.addEventListener('close', () => {
    log('websocket closed');
    wsBtn.textContent = 'Start WebSocket';
    socket = null;
  });

  socket.addEventListener('error', () => {
    log('websocket error');
  });
}

pingBtn.addEventListener('click', postPing);
pongBtn.addEventListener('click', getPong);
wsBtn.addEventListener('click', toggleWebSocket);

getWsBtn.addEventListener('click', async () => {
  if (await getPong()) {
    toggleWebSocket();
  }
});

postWsBtn.addEventListener('click', async () => {
  if (await postPing()) {
    toggleWebSocket();
  }
});
