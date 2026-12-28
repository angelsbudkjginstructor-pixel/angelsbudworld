
/* ---------- 3B. HELP FOR DIFFICULT WI-FI (v19) ----------
   Students and teacher talk directly, device to device. Some Wi-Fi blocks that. Then the game goes through a RELAY: a server that only passes the (scrambled) data on.
   Open Relay by Metered is free (20 GB each month) and publishes this shared key for everybody: https://www.metered.ca/tools/openrelay/
   If it ever stops working, add another relay to MY_RELAY, for example {urls:'turn:address:443?transport=tcp',username:'...',credential:'...'} (this file is public, so never use a paid one). */
const MY_RELAY=[],OPEN_RELAY={host:'staticauth.openrelay.metered.ca',key:'openrelayprojectsecret'};
const ICE=PEER_OPTS.config||(PEER_OPTS.config={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}],sdpSemantics:'unified-plan'});
const iceBase=ICE.iceServers.concat(MY_RELAY),ownIce=!!window.ABW_ICE;
// the relay wants a name with an end time, signed with the key. It is made again every 6 hours.
async function relayKey(){if(ownIce){ICE.iceServers.splice(0,99,...window.ABW_ICE);return;}try{const u=String(Math.floor(Date.now()/1000)+86400),e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(OPEN_RELAY.key),{name:'HMAC',hash:'SHA-1'},false,['sign']),c=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC',k,e.encode(u))))),h=OPEN_RELAY.host;
 ICE.iceServers.splice(0,99,...iceBase,{urls:['turn:'+h+':80','turn:'+h+':443?transport=tcp','turns:'+h+':443?transport=tcp'],username:u,credential:c});}catch(e){}} // PeerJS keeps this same list, so new connections use the new key
relayKey();setInterval(relayKey,216e5);
// CONNECTION CHECK: which paths work on this internet? direct = device to device, relay = through the helper server
function netCheck(done){const r={direct:false,relay:false};let pc,over=false;const end=()=>{if(over)return;over=true;clearTimeout(t);try{pc.close();}catch(e){}done(r);},t=setTimeout(end,9000);
 try{pc=new RTCPeerConnection({iceServers:ICE.iceServers});pc.createDataChannel('x');pc.onicecandidate=e=>{if(!e.candidate){end();return;}const c=e.candidate.candidate;if(/ typ srflx/.test(c))r.direct=true;if(/ typ relay/.test(c))r.relay=true;if(r.direct&&r.relay)end();};pc.createOffer().then(o=>pc.setLocalDescription(o)).catch(end);}catch(e){end();}}

// ----- OUR OWN HELPER SERVER (v20, folder relay/): used only when the direct path is blocked. It works like opening a normal website, so nearly every Wi-Fi allows it. -----
const HELP=window.ABW_HELP||'wss://angelsbud-helper.onrender.com';
// WsLink looks the same as a PeerJS connection: on(), send(), close(), open, peer
class WsLink{constructor(id,out,bye){this.peer=id;this.open=false;this.ws=true;this.f={};this.out=out;this.bye=bye;this.lt={};}
 on(e,f){(this.f[e]=this.f[e]||[]).push(f);return this;}emit(e,v){(this.f[e]||[]).slice().forEach(f=>f(v));}
 send(m){if(!this.open)return;const k=m&&m.t;if(k==='s'||k==='u'){const n=performance.now();if(n-(this.lt[k]||-999)<190)return;this.lt[k]=n;}this.out(m);} // positions go 5 times a second here, to save data
 end(){if(this.dead)return;this.dead=true;this.open=false;this.emit('close');}close(){if(this.dead)return;this.bye();this.end();}}
// student: open a link to a room. no() is called when it did not work
function wsJoin(room,ok,no){let ws,l=null;try{ws=new WebSocket(HELP+'/?join='+encodeURIComponent(room));}catch(e){no();return ()=>{};}
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}if(m.e==='o'&&!l){l=new WsLink(String(m.i),d=>{if(ws.readyState===1)ws.send(JSON.stringify({d}));},()=>ws.close());l.open=true;ok(l);}else if(m.e==='m'&&l)l.emit('data',m.d);};
 ws.onclose=()=>{if(l)l.end();else no();};return ()=>{if(!l){ws.onclose=null;try{ws.close();}catch(e){}}};}
// teacher: keep a room open on the helper. conn(link) is called for every student. Returns a function that stops it
function wsHost(room,conn){const key=[...crypto.getRandomValues(new Uint8Array(16))].map(v=>v.toString(16).padStart(2,'0')).join('');let ws=null,stop=false,L={};
 const go=()=>{if(stop)return;L={};try{ws=new WebSocket(HELP+'/?host='+encodeURIComponent(room)+'&key='+key);}catch(e){return;}const w=ws;
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}const i=String(m.i);if(m.e==='o'){const l=L[i]=new WsLink(i,d=>{if(w.readyState===1&&w.bufferedAmount<1e6)w.send(JSON.stringify({i,d}));},()=>{delete L[i];if(w.readyState===1)w.send(JSON.stringify({i,e:'c'}));});l.open=true;conn(l);l.emit('open');}else if(m.e==='m'&&L[i])L[i].emit('data',m.d);else if(m.e==='c'&&L[i]){const l=L[i];delete L[i];l.end();}};
  const beat=setInterval(()=>{if(w.readyState===1)w.send('{"i":"-","e":"p"}');},window.ABW_BEAT||240000); // a small sign of life every 4 minutes: a free server falls asleep after 15 quiet minutes
  w.onclose=()=>{clearInterval(beat);Object.values(L).forEach(l=>l.end());L={};if(!stop)setTimeout(go,8000);};};go();return ()=>{stop=true;try{ws.close();}catch(e){}};}
// DIAL: call a room on both paths. Direct first; the helper after some seconds. cb(link) gets the first path that works.
const wsLast=()=>{try{return Date.now()-(+localStorage.getItem('abw_ws')||0)<6048e5;}catch(e){return false;}}; // this device needed the helper in the last 7 days: start it sooner
function dial(p,id,cb,st){st=st||{};if(p.dialStop)p.dialStop();let won=false,over=false,cut=null,t=0,t0=Date.now();
 const stop=p.dialStop=()=>{over=true;clearTimeout(t);if(cut)cut();cut=null;};
 const got=l=>{if(won||over||p.abwStop){try{l.close();}catch(e){}return;}won=true;stop();if(l.ws)try{localStorage.setItem('abw_ws',Date.now());}catch(e){}cb(l);};
 const help=()=>{if(won||over||p.abwStop)return;st.help=st.help||'try';cut=wsJoin(id,l=>{st.help='ok';got(l);},()=>{cut=null;if(!won&&!over&&Date.now()-t0<9e4)t=setTimeout(help,3000);});};
 t=setTimeout(help,wsLast()?1500:5000);st.now=()=>{if(!st.help){clearTimeout(t);help();}};
 if(!p.destroyed){const c=p.connect(id);if(c){c.on('open',()=>got(c));}}return stop;}
const killPeer=p=>{if(!p)return;p.abwStop=true;if(p.dialStop)p.dialStop();try{p.destroy();}catch(e){}};
// is the helper awake? (free servers sleep; the first call wakes them in about a minute)
function helpCheck(done){let over=false;const end=v=>{if(!over){over=true;done(v);}};setTimeout(()=>end(false),8000);fetch(HELP.replace(/^ws/,'http')+'/',{cache:'no-store'}).then(r=>end(r.ok)).catch(()=>end(false));}
// the words a student sees when joining did not work. srv = the game server answered
function joinFail(srv,code){const m=$('menuMsg');m.textContent='Checking your internet…';netCheck(r=>helpCheck(h=>{if(S.mode!=='menu')return;const w=!srv&&!h?'This internet cannot reach the game server. Please try another Wi-Fi or a hotspot.':h?'Could not reach room '+code+'. Ask your teacher to refresh the teacher page, then try the new code.':'This Wi-Fi blocks the class room. Please try again in one minute, or use another Wi-Fi or a hotspot.',y=v=>v?'✔':'✘';
 m.innerHTML=esc(w)+'<br><small>You can still tap Play and play alone. For your teacher: server '+y(srv)+' · direct '+y(r.direct)+' · helper '+y(h)+'</small>';}));}
