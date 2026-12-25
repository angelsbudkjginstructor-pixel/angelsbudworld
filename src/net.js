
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
// the words a student sees when joining did not work. srv = the game server answered
function joinFail(srv,code){const m=$('menuMsg');m.textContent='Checking your internet…';netCheck(r=>{if(S.mode!=='menu')return;const w=!srv?'This internet cannot reach the game server. Please try another Wi-Fi or a hotspot.':r.relay?'Could not reach room '+code+'. Ask your teacher to refresh the teacher page, then try the new code.':'This Wi-Fi blocks the class room. Please try another Wi-Fi or a hotspot.';
 m.innerHTML=esc(w)+'<br><small>You can still tap Play and play alone. For your teacher: server '+(srv?'✔':'✘')+' · direct '+(r.direct?'✔':'✘')+' · relay '+(r.relay?'✔':'✘')+'</small>';});}
