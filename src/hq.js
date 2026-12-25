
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
 p.on('open',()=>{hqBusy=false;if(!hqWs)hqWs=wsHost(HQ,hqConn);});p.on('disconnected',()=>{try{if(!p.destroyed)p.reconnect();}catch(e){}});
 p.on('error',e=>{if(p!==hqPeer)return;if(e.type==='unavailable-id')hqBusy=true;if(e.type==='unavailable-id'||p.destroyed)setTimeout(hqHost,8000);});
 p.on('connection',hqConn);}
let hqWs=null;const hqConn=c=>{if(Object.keys(SOLO).length>=60){c.close();return;}const bye=()=>{if(SOLO[c.peer]&&SOLO[c.peer].c===c)delete SOLO[c.peer];};
  c.on('data',d=>{if(hostRemote(c,d))return;if(d&&SOLO[c.peer]&&(hostLevel(d,SOLO[c.peer].name)||hostTown(c,d,SOLO[c.peer].name)))return;if(!d||d.t!=='solo')return;if(!SOLO[c.peer])setTimeout(()=>sendLv(c),400);SOLO[c.peer]={c,inv:SOLO[c.peer]?SOLO[c.peer].inv:0,name:clean(d.n,14)||'Player',grade:clamp(num(d.g)|0,1,7),zone:ZN[d.zn]?d.zn:'hub',t:Date.now()};hqSend(SOLO[c.peer],c.peer);});c.on('close',bye);c.on('error',bye);};
function hqSend(q,id){try{if(q.c.open)q.c.send({t:'ctl',pa:soloPause||held.has(holdKey(q.name,id)),sh:shutNow(),bk:tBrk,iv:Date.now()<(q.inv||0)&&S.code?S.code:0,vn:q.inv||0});}catch(e){}}
function hqTick(){for(const i in SOLO){if(Date.now()-SOLO[i].t>12000){try{SOLO[i].c.close();}catch(e){}delete SOLO[i];}else hqSend(SOLO[i],i);}}
const holdBtn=(name,id)=>{const k=holdKey(name,id),on=held.has(k);return `<button class="hold ${on?'green':'plain'}" data-h="${esc(k)}" aria-label="${on?'Resume':'Pause'} ${esc(name)}">${on?'▶':'⏸'}</button>`;};
function setHtml(e,h){if(e.lastH!==h){e.lastH=h;e.innerHTML=h;}} // redraw only when something changed, so buttons are easy to tap
function drawSolo(){const L=Object.keys(SOLO),sh=shutNow();$('tsoloN').textContent='Playing alone ('+L.length+')';$('tspause').textContent=soloPause?'▶ Resume all':'⏸ Pause all';$('tspause').className=soloPause?'green':'red';$('tshut').textContent=sh?'🔓 Open the game':'🔒 Close the game';$('tshut').className=sh?'green':'red';
 setHtml($('tsolo'),(sh?'<div class="shut">🔒 Closed until you open it, or until midnight.</div>':'')+(hqBusy?'<small>Another teacher page is open. Refresh this page, type your PIN and tap Control this class.</small>':L.length?'<table>'+L.map(i=>{const q=SOLO[i];return `<tr><td>${esc(q.name)} (G${q.grade})</td><td>${ZN[q.zone]}</td><td><button class="hold ${Date.now()<(q.inv||0)?'green':'blue'}" data-v="${esc(i)}" aria-label="Invite ${esc(q.name)}">📣</button> ${holdBtn(q.name,i)}</td></tr>`;}).join('')+'</table>':'<small>Nobody is playing alone now.</small>'));}
// ----- invite a student who plays alone, or remove someone from the class room -----
let tBrk=30;if(TEACH){const v=store('abw_tbrk');tBrk=v===1?0:[20,30,45,60].includes(v)?v:30;}$('tbrk').value=tBrk;$('tbrk').onchange=e=>{tBrk=+e.target.value;store('abw_tbrk',tBrk||1);hqTick();toast(tBrk?'Break reminder after '+tBrk+' minutes.':'Break reminder is off.');};
const gone=new Set();let xArm='',xT=0; // removed names
function invite(i){const q=SOLO[i];if(q){q.inv=Date.now()+60000;gone.delete(holdKey(q.name,i));held.delete(holdKey(q.name,i));hqSend(q,i);}}
$('tinv').onclick=()=>{const L=Object.keys(SOLO);L.forEach(invite);drawSolo();toast(L.length?'Invited '+L.length+(L.length>1?' students.':' student.')+' They can tap Join.':'Nobody is playing alone now.');};
$('tsolo').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-v]');if(!b)return;e.preventDefault();const q=SOLO[b.dataset.v];invite(b.dataset.v);drawSolo();if(q)toast('Invited '+q.name+'.');});
const kickBtn=id=>{const a=xArm===id&&Date.now()<xT;return `<button class="hold ${a?'red':'plain'}" data-x="${esc(id)}" aria-label="Remove">${a?'Remove?':'✖'}</button>`;};
$('tlist').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-x],[data-b]');if(!b)return;e.preventDefault();if(b.dataset.b){gone.delete(b.dataset.b);drawTeacher();return;}const i=b.dataset.x,p=hostPlayers[i],c=conns[i];if(!p)return;if(xArm!==i||Date.now()>xT){xArm=i;xT=Date.now()+4000;drawTeacher();return;} // tap twice, so nobody is removed by accident
 xArm='';gone.add(holdKey(p.name,i));try{c.send({t:'kick'});}catch(x){}byeRoom(i);setTimeout(()=>{try{c.close();}catch(x){}},600);toast(p.name+' was removed.');drawTeacher();});
const goneHtml=()=>gone.size?'<small>Removed: '+[...gone].map(n=>`${esc(n.length>14?'Player':n)} <button class="hold plain" data-b="${esc(n)}">Let back in</button>`).join(' ')+'</small>':'';
['tlist','tsolo'].forEach(k=>$(k).addEventListener('pointerdown',e=>{const b=e.target.closest('[data-h]');if(!b)return;e.preventDefault();const n=b.dataset.h;if(held.has(n))held.delete(n);else held.add(n);hqTick();drawTeacher();}));
$('tspause').onclick=()=>{soloPause=!soloPause;hqTick();drawSolo();toast(soloPause?'Students playing alone are paused.':'Students playing alone can play again.');};
$('tshut').onclick=()=>{shutT=shutNow()?0:midnight();store('abw_tshut',shutT);hqTick();drawSolo();toast(shutT?'The game is closed for students playing alone. Your class room still works.':'The game is open again.',4000);};
// ----- student side -----
let hqS=null,hqC=null,hqHeard=0,hqPa=false,hqTry=0;
const shutS=()=>{const t=store('abw_shut');return t>Date.now()&&t<Date.now()+864e5;};
function saveShut(v){v=num(v);if(v!==store('abw_shut'))store('abw_shut',v);}
function hqStop(){inv='';const p=hqS;const c=hqC;hqS=hqC=null;hqPa=false;if(c&&c.ws)c.close();killPeer(p);}
function hqCall(){ // runs every 2 seconds in the student's game
 if(TEACH||typeof Peer==='undefined')return;if(S.mode!=='solo'){if(hqS)hqStop();return;}const now=Date.now();
 if(hqC&&hqC.open){if(now-hqHeard>10000){try{hqC.close();}catch(e){}hqC=null;}else try{hqC.send({t:'solo',n:S.name,g:S.grade,zn:me?zoneNow():'hub'});}catch(e){}}
 else if(now>hqTry){hqTry=now+(wsLast()?15000:12000);if(!hqS||hqS.destroyed||hqS.disconnected){killPeer(hqS);const p=hqS=new Peer(undefined,PEER_OPTS);p.on('open',()=>{if(p===hqS)hqLink();});p.on('error',e=>{if(e.type==='peer-unavailable'&&p.dialStop)p.dialStop();});}else hqLink();}
 if(hqPa&&now-hqHeard>60000)hqPa=false; // the teacher's page has been gone for a minute: do not leave a student stuck
 soloGate();}
function hqLink(){const p=hqS;dial(p,HQ,c=>{if(p!==hqS){c.close();return;}hqC=c;hqHeard=Date.now();try{c.send({t:'solo',n:S.name,g:S.grade,zn:me?zoneNow():'hub'});}catch(e){}
 c.on('data',d=>{if(p===hqS&&d&&d.t==='lvs'){hqHeard=Date.now();gotLevels(d);return;}if(p===hqS&&d&&d.t==='bra'){hqHeard=Date.now();gotTown(d);return;}if(p!==hqS||!d||d.t!=='ctl')return;hqHeard=Date.now();hqPa=!!d.pa;saveShut(d.sh);setBrk(d.bk);soloGate();hqInv(typeof d.iv==='string'&&/^[A-Z0-9]{4}$/.test(d.iv)?d.iv:'',num(d.vn));});c.on('close',()=>{if(hqC===c)hqC=null;});});}
let inv='',kicked=false,invN=0;function hqInv(c,n){if(c===inv&&n===invN)return;const again=!c&&!inv;inv=c;invN=n;if(again)return;$('pJoin').textContent='Join my class';if(!c){netBadge();return;}kicked=false;SND.win();if(S.paused||modalOpen||run||raid||cine||dun)toast('📣 Your teacher is inviting you! Tap the Join button at the top.',5000);else askInv();netBadge();} // the invitation does not interrupt a fight
function askInv(){openModal('📣 Your teacher is inviting you!','#0f9d58');$('mBody').innerHTML='<div class="q">Your class is playing together now.</div><button class="big green" id="jy">Join my class</button><button class="big plain" id="jn">Not now</button>';$('jy').onclick=joinInv;$('jn').onclick=closeModal;}
function joinInv(){const c=inv;closeModal();if(!c)return;toast('Joining…',2500);if(run)endRun();connectRoom(c,null);}
$('net').onclick=()=>{if(S.mode==='solo'&&inv&&!modalOpen&&!cine)askInv();};
const PAUSE_TXT=$('pTxt').innerHTML;
function soloGate(){if(S.mode!=='solo')return;const sh=shutS(),rs=restLeft(),on=!!(sh||hqPa||rs);$('pTxt').innerHTML=sh?'🔒 The game is closed now.<br>Your teacher will open it again.':hqPa||!rs?PAUSE_TXT:'⏰ Break time! '+Math.floor(rs/60000)+':'+String(Math.floor(rs/1000)%60).padStart(2,'0')+'<br><small>Stretch, drink some water and look far away.</small>';$('pJoin').classList.toggle('hide',!on);if(on!==S.paused){S.paused=on;$('pause').classList.toggle('hide',!on);if(on){closeModal();for(const k in keys)keys[k]=false;}}}
function classGate(){$('pTxt').innerHTML=PAUSE_TXT;$('pJoin').classList.add('hide');} // inside a class room the normal pause words are used
$('pJoin').onclick=()=>{if(inv)joinInv();else location.reload();}; // back to the start page, where the room code can be typed
