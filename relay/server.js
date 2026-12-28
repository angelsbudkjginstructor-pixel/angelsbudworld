/* ANGELS BUD WORLD - HELPER SERVER (v1.0.1)
   Prepared by Hafifi-115 KJG, Angels Bud Academy

   WHY:  some Wi-Fi does not let a student's device talk directly to the teacher's device.
         Then both of them connect to this server, and it passes the messages on.
   SAFE: it saves nothing and writes no names or messages in the log. It only accepts pages from ORIGINS.
         The students still cannot chat: it only carries the same game messages as before.
   HOW:  teacher  -> wss://server/?host=ROOM&key=SECRET     (one teacher page for each room)
         student  -> wss://server/?join=ROOM
   CHANGE LOG: 1.0 first version (25 Dec 2026)
               1.0.1 newer, safer version of the ws library (28 Dec 2026) */

/* ---------- 1. SETTINGS ---------- */
const PORT = process.env.PORT || 10000;
const ORIGINS = (process.env.ORIGINS || 'https://angelsbudkjginstructor-pixel.github.io').split(','); // pages that may use it
const ROOM_NAME = /^angelsbud-world3-[A-Za-z0-9]{2,8}$/;
const MAX_ALL = 300;          // connections at the same time
const MAX_ROOM = 60;          // students in one room
const MAX_BYTES = 256 * 1024; // biggest single message
const MAX_PER_10S = 400;      // messages from one device in 10 seconds

/* ---------- 2. START ---------- */
const http = require('http'), crypto = require('crypto'), { WebSocketServer } = require('ws');
const rooms = new Map();      // room name -> { ws: teacher, key, students: Map(id -> ws) }
let gone = 0; // bytes sent to devices that already left
const sentBytes = () => { let n = gone; wss.clients.forEach(w => { n += w.sock ? w.sock.bytesWritten : 0; }); return n; };
const server = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*' }); r.end('Angels Bud helper is awake. Data sent since it woke up: ' + (sentBytes() / 1048576).toFixed(3) + ' MB'); });
const wss = new WebSocketServer({ noServer: true, maxPayload: MAX_BYTES, perMessageDeflate: { threshold: 64, concurrencyLimit: 4, zlibDeflateOptions: { level: 6, memLevel: 7 } } });

server.on('upgrade', (req, sock, head) => {
  sock.on('error', () => {});
  if (!ORIGINS.includes(req.headers.origin || '') || wss.clients.size >= MAX_ALL) { sock.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n'); return; }
  wss.handleUpgrade(req, sock, head, ws => {
    let u; try { u = new URL(req.url, 'http://x'); } catch (e) { ws.close(4000); return; }
    ws.alive = true; ws.n = 0; ws.sock = sock;
    ws.on('close', () => { gone += sock.bytesWritten; });
    ws.on('pong', () => { ws.alive = true; });
    ws.on('error', () => {});
    const host = u.searchParams.get('host'), join = u.searchParams.get('join');
    if (host && ROOM_NAME.test(host)) teacher(ws, host, String(u.searchParams.get('key') || ''));
    else if (join && ROOM_NAME.test(join)) student(ws, join);
    else ws.close(4000, 'bad room');
  });
});

/* ---------- 3. SMALL HELPERS ---------- */
const send = (ws, o) => { if (ws.readyState === 1 && ws.bufferedAmount < 1e6) ws.send(JSON.stringify(o)); }; // a very slow device skips messages
const read = (ws, raw) => { ws.alive = true; if (++ws.n > MAX_PER_10S) { ws.close(4008, 'too fast'); return null; } try { return JSON.parse(raw); } catch (e) { return null; } };

/* ---------- 4. TEACHER ---------- */
function teacher(ws, name, key) {
  const old = rooms.get(name);
  if (key.length < 16) { ws.close(4000); return; }
  if (old && old.key !== key) { ws.close(4009, 'room is taken'); return; }  // another page has this room
  if (old) { rooms.delete(name); old.ws.close(4001); old.students.forEach(s => s.close(4001)); } // the same page came back
  const room = { ws, key, students: new Map() };
  rooms.set(name, room);
  send(ws, { e: 'ready' });
  ws.on('message', raw => {
    const m = read(ws, raw), s = m && room.students.get(m.i);
    if (!s) return;
    if (m.e === 'c') s.close(4001); else send(s, { e: 'm', d: m.d });
  });
  ws.on('close', () => { if (rooms.get(name) === room) rooms.delete(name); room.students.forEach(s => s.close(4001)); });
}

/* ---------- 5. STUDENT ---------- */
function student(ws, name) {
  const room = rooms.get(name);
  if (!room) { ws.close(4004, 'no teacher'); return; }
  if (room.students.size >= MAX_ROOM) { ws.close(4003, 'full'); return; }
  const id = 'w' + crypto.randomUUID();
  room.students.set(id, ws);
  send(room.ws, { e: 'o', i: id });
  send(ws, { e: 'o', i: id });
  ws.on('message', raw => { const m = read(ws, raw); if (m) send(room.ws, { e: 'm', i: id, d: m.d }); });
  ws.on('close', () => { room.students.delete(id); send(room.ws, { e: 'c', i: id }); });
}

/* ---------- 6. CLEAN UP: close devices that went away ---------- */
setInterval(() => wss.clients.forEach(ws => { if (!ws.alive) { ws.terminate(); return; } ws.alive = false; ws.ping(); }), 25000);
setInterval(() => wss.clients.forEach(ws => { ws.n = 0; }), 10000);
server.listen(PORT, () => console.log('Helper is ready on port ' + PORT));
