
/* ---------- 15K. CONTROL LINE (v10.6): the teacher can pause or close the game of students who play alone ---------- */
// Every game played alone quietly calls the teacher's page (HQ), on any Wi-Fi. If no teacher page is open, nobody answers and it tries again.
// "Close" is remembered on the student's device until the teacher opens the game again, or until midnight.
const HQ=PREFIX+'hq',SOLO={},held=new Set(); // SOLO = students playing alone (teacher side), held = students paused one by one
const store=(k,v)=>{try{if(v===undefined)return num(+localStorage.getItem(k));localStorage.setItem(k,v);}catch(e){}return 0;};
const midnight=()=>{const d=new Date();d.setHours(24,0,0,0);return d.getTime();};
const holdKey=(name,id)=>name==='Player'?id:name; // students without a name are held by their connection, not by name
let soloPause=false,shutT=TEACH?store('abw_tshut'):0,hqBusy=false,hqPeer=null;
const shutNow=()=>shutT>Date.now()?shutT:0;
// ----- teacher side -----
function hqHost(){if(hqPeer)try{hqPeer.destroy();}catch(e){}let p;try{p=hqPeer=new Peer(HQ,PEER_OPTS);}catch(e){return;}
 p.on('open',()=>hqBusy=false);p.on('disconnected',()=>{try{if(!p.destroyed)p.reconnect();}catch(e){}});
 p.on('error',e=>{if(p!==hqPeer)return;if(e.type==='unavailable-id')hqBusy=true;if(e.type==='unavailable-id'||p.destroyed)setTimeout(hqHost,8000);});
 p.on('connection',c=>{if(Object.keys(SOLO).length>=60){c.close();return;}const bye=()=>{if(SOLO[c.peer]&&SOLO[c.peer].c===c)delete SOLO[c.peer];};
  c.on('data',d=>{if(!d||d.t!=='solo')return;SOLO[c.peer]={c,name:clean(d.n,14)||'Player',grade:clamp(num(d.g)|0,1,7),zone:ZN[d.zn]?d.zn:'hub',t:Date.now()};hqSend(SOLO[c.peer],c.peer);});c.on('close',bye);c.on('error',bye);});}
function hqSend(q,id){try{if(q.c.open)q.c.send({t:'ctl',pa:soloPause||held.has(holdKey(q.name,id)),sh:shutNow()});}catch(e){}}
function hqTick(){for(const i in SOLO){if(Date.now()-SOLO[i].t>12000){try{SOLO[i].c.close();}catch(e){}delete SOLO[i];}else hqSend(SOLO[i],i);}}
const holdBtn=(name,id)=>{const k=holdKey(name,id),on=held.has(k);return `<button class="hold ${on?'green':'plain'}" data-h="${esc(k)}" aria-label="${on?'Resume':'Pause'} ${esc(name)}">${on?'▶':'⏸'}</button>`;};
function setHtml(e,h){if(e.lastH!==h){e.lastH=h;e.innerHTML=h;}} // redraw only when something changed, so buttons are easy to tap
function drawSolo(){const L=Object.keys(SOLO),sh=shutNow();$('tsoloN').textContent='Playing alone ('+L.length+')';$('tspause').textContent=soloPause?'▶ Resume all':'⏸ Pause all';$('tspause').className=soloPause?'green':'red';$('tshut').textContent=sh?'🔓 Open the game':'🔒 Close the game';$('tshut').className=sh?'green':'red';
 setHtml($('tsolo'),(sh?'<div class="shut">🔒 Closed until you open it, or until midnight.</div>':'')+(hqBusy?'<small>Another teacher page is open. Use that page, or close it and wait a few seconds.</small>':L.length?'<table>'+L.map(i=>{const q=SOLO[i];return `<tr><td>${esc(q.name)} (G${q.grade})</td><td>${ZN[q.zone]}</td><td>${holdBtn(q.name,i)}</td></tr>`;}).join('')+'</table>':'<small>Nobody is playing alone now.</small>'));}
['tlist','tsolo'].forEach(k=>$(k).addEventListener('pointerdown',e=>{const b=e.target.closest('[data-h]');if(!b)return;e.preventDefault();const n=b.dataset.h;if(held.has(n))held.delete(n);else held.add(n);hqTick();drawTeacher();}));
$('tspause').onclick=()=>{soloPause=!soloPause;hqTick();drawSolo();toast(soloPause?'Students playing alone are paused.':'Students playing alone can play again.');};
$('tshut').onclick=()=>{shutT=shutNow()?0:midnight();store('abw_tshut',shutT);hqTick();drawSolo();toast(shutT?'The game is closed for students playing alone. Your class room still works.':'The game is open again.',4000);};
// ----- student side -----
let hqS=null,hqC=null,hqHeard=0,hqPa=false,hqTry=0;
const shutS=()=>{const t=store('abw_shut');return t>Date.now()&&t<Date.now()+864e5;};
function saveShut(v){v=num(v);if(v!==store('abw_shut'))store('abw_shut',v);}
function hqStop(){const p=hqS;hqS=hqC=null;hqPa=false;if(p)try{p.destroy();}catch(e){}}
function hqCall(){ // runs every 2 seconds in the student's game
 if(TEACH||typeof Peer==='undefined')return;if(S.mode!=='solo'){if(hqS)hqStop();return;}const now=Date.now();
 if(hqC&&hqC.open){if(now-hqHeard>10000){try{hqC.close();}catch(e){}hqC=null;}else try{hqC.send({t:'solo',n:S.name,g:S.grade,zn:me?zoneNow():'hub'});}catch(e){}}
 else if(now>hqTry){hqTry=now+12000;if(!hqS||hqS.destroyed||hqS.disconnected){if(hqS)try{hqS.destroy();}catch(e){}const p=hqS=new Peer(undefined,PEER_OPTS);p.on('open',()=>{if(p===hqS)hqLink();});p.on('error',()=>{});}else hqLink();}
 if(hqPa&&now-hqHeard>60000)hqPa=false; // the teacher's page has been gone for a minute: do not leave a student stuck
 soloGate();}
function hqLink(){const p=hqS,c=p.connect(HQ);if(!c)return;c.on('open',()=>{if(p!==hqS){c.close();return;}hqC=c;hqHeard=Date.now();try{c.send({t:'solo',n:S.name,g:S.grade,zn:me?zoneNow():'hub'});}catch(e){}});
 c.on('data',d=>{if(p!==hqS||!d||d.t!=='ctl')return;hqHeard=Date.now();hqPa=!!d.pa;saveShut(d.sh);soloGate();});c.on('close',()=>{if(hqC===c)hqC=null;});}
const PAUSE_TXT=$('pTxt').innerHTML;
function soloGate(){if(S.mode!=='solo')return;const sh=shutS(),on=sh||hqPa;$('pTxt').innerHTML=sh?'🔒 The game is closed now.<br>Your teacher will open it again.':PAUSE_TXT;$('pJoin').classList.toggle('hide',!on);if(on!==S.paused){S.paused=on;$('pause').classList.toggle('hide',!on);if(on){closeModal();for(const k in keys)keys[k]=false;}}}
function classGate(){$('pTxt').innerHTML=PAUSE_TXT;$('pJoin').classList.add('hide');} // inside a class room the normal pause words are used
$('pJoin').onclick=()=>location.reload(); // back to the start page, where the room code can be typed
