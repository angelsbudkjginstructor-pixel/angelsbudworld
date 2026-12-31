
/* ---------- 15M. PLAY ANYWHERE (v12): tap to walk, take progress home, break timer, practise my mistakes ---------- */
// ----- TAP TO WALK: tap or click the ground and the character walks there. Taps near an answer or a door go straight to it. -----
let goal=null;const ray=new THREE.Raycaster(),tapV=new THREE.Vector3(),tapRing=new THREE.Mesh(new THREE.RingGeometry(.55,.8,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));tapRing.rotation.x=-Math.PI/2;tapRing.visible=false;scene.add(tapRing);
const scrD=(x,y,z,sx,sy)=>{tapV.set(x,y,z).project(cam);return tapV.z>1?1e9:Math.hypot((tapV.x+1)/2*innerWidth-sx,(1-tapV.y)/2*innerHeight-sy);};
const tapOk=()=>S.tapw&&me&&(S.mode==='solo'||S.mode==='student')&&!modalOpen&&!S.paused&&!cine&&!run&&!P.fly&&!(raid&&raid.sig)&&!hsFreeze();
function tapWalk(sx,sy){if(area&&area.tap&&!modalOpen&&!S.paused){area.tap(sx,sy);return;}if(!tapOk())return;let T=null,b=70;
 orbs.forEach(o=>{const y=(o.g.position.y||0);[1.2,3].forEach(h=>{const d=scrD(o.x,y+h,o.z,sx,sy);if(d<b){b=d;T={x:o.x,z:o.z,y:0,stop:.2};}});});
 if(!T){b=55;inter.forEach(n=>{const q=me.position;if(Math.hypot(n.x-q.x,n.z-q.z)>70||!n.label())return;const d=scrD(n.x,1.4,n.z,sx,sy);if(d<b){b=d;T={x:n.x,z:n.z,stop:Math.max(.5,n.r*.6)};}});}
 if(!T&&area&&area.tp){b=48;area.tp.forEach(o=>{const d=scrD(o.x,o.y,o.z,sx,sy);if(d<b){b=d;T={x:o.x+(o.dx||0),z:o.z+(o.dz||0),y:0,stop:.4};}});} // stands, tables and doors in a job
 if(!T){ray.setFromCamera({x:sx/innerWidth*2-1,y:1-sy/innerHeight*2},cam);const o=ray.ray.origin,d=ray.ray.direction;for(let t=2;t<95;t+=.35){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t,g=groundAt(x,z,y+.35);if(g&&g.y>=y-.35){T={x,z,y:g.y,stop:.35};break;}}}
 if(!T)return;const g=groundAt(T.x,T.z,(T.y||me.position.y)+1);T.y=g?g.y:me.position.y;T.best=1e9;T.t=0;T.tries=0;T.way=T.y-me.position.y<3&&!P.air?findWay(me.position,T):null;goal=T;tapRing.position.set(T.x,T.y+.12,T.z);tapRing.visible=true;}
// ----- FIND THE WAY: looks for a path around houses and over bridges, on a grid of 1-metre squares (A* search) -----
const wallHit=(x,z,y,m)=>walls.some(w=>!(y>w.y-.3||(w.y0&&y<w.y0-1.5)||(w.boss&&!raid))&&(x-w.x)**2+(z-w.z)**2<(w.r+m)**2);
function stepTo(x,z,y,m){const g=groundAt(x,z,y);return g&&Math.abs(g.y-y)<.6&&!wallHit(x,z,g.y,m)?g.y:null;}
function lineOk(a,b){const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.5);let y=a.y;for(let i=1;i<=n;i++){y=stepTo(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,y,.5);if(y===null)return false;}return Math.abs(y-b.y)<.7;}
function findWay(p,T){const s={x:p.x,y:p.y,z:p.z};if(lineOk(s,T))return null; // a straight walk is fine
 const seen=new Map(),heap=[],key=(i,j)=>i*4096+j,H=(x,z)=>Math.hypot(T.x-x,T.z-z);
 const push=n=>{let i=heap.push(n)-1;while(i){const k=(i-1)>>1;if(heap[k].f<=n.f)break;heap[i]=heap[k];i=k;}heap[i]=n;},pull=()=>{const top=heap[0],n=heap.pop();if(heap.length){let i=0;for(;;){let k=2*i+1;if(k>=heap.length)break;if(k+1<heap.length&&heap[k+1].f<heap[k].f)k++;if(heap[k].f>=n.f)break;heap[i]=heap[k];i=k;}heap[i]=n;}return top;};
 let best={i:0,j:0,x:s.x,z:s.z,y:s.y,g:0,h:H(s.x,s.z),up:null};best.f=best.h;push(best);seen.set(0,0);
 for(let c=0;heap.length&&c<9000;c++){const n=pull();if(n.done)continue;if(n.g>seen.get(key(n.i,n.j)))continue;if(n.h<best.h)best=n;if(n.h<.9&&Math.abs(n.y-T.y)<.8)break;
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const i=n.i+a,j=n.j+b,g=n.g+(a&&b?1.414:1),k=key(i,j),o=seen.get(k);if(o!==undefined&&o<=g)continue;const x=s.x+i,z=s.z+j,y=stepTo(x,z,n.y,.55);if(y===null||(a&&b&&(stepTo(s.x+n.i,z,n.y,.5)===null||stepTo(x,s.z+n.j,n.y,.5)===null)))continue;seen.set(k,g);const h=H(x,z);push({i,j,x,z,y,g,h,f:g+h,up:n});}}
 if(best.h>Math.max(4.5,T.stop+2)||best.g<1)return null; // no way on foot: walk straight and try to jump
 const L=[];for(let n=best;n;n=n.up)L.unshift(n);if(best.h>T.stop){if(best.h<.95&&lineOk(best,T))L.push({x:T.x,y:T.y,z:T.z});else{T.x=best.x;T.z=best.z;T.y=best.y;T.stop=.4;}} // the tap was on a tree or a house: stop next to it
 const W=[];let a=0;while(a<L.length-1){let b=L.length-1;while(b>a+1&&!lineOk(L[a],L[b]))b=b-a>12?a+((b-a)>>1):b-1;W.push(L[b]);a=b;}return W;}
function tapStop(){goal=null;tapRing.visible=false;}
// gives the walking direction for this moment, or null when there is nowhere to go
function tapDir(dt,busyKeys){if(!goal)return null;if(busyKeys||!tapOk()){tapStop();return null;}
 const G=goal,p=me.position;while(G.way&&G.way.length>1&&Math.hypot(G.way[0].x-p.x,G.way[0].z-p.z)<.6){G.way.shift();G.best=1e9;G.t=0;}
 const T=G.way&&G.way.length>1?Object.assign(G.sub=G.sub||{},{x:G.way[0].x,y:G.way[0].y,z:G.way[0].z,stop:0}):G;let dx=T.x-p.x,dz=T.z-p.z;const d=Math.hypot(dx,dz);tapRing.scale.setScalar(1+Math.sin(clock*7)*.12);if(d<T.stop&&Math.abs(p.y-T.y)<1.4){tapStop();return null;}dx/=d||1;dz/=d||1;
 if(!G.way)for(const w of walls){if(p.y>w.y-.3||(w.y0&&p.y<w.y0-1.5)||(w.boss&&!raid))continue;const ex=w.x-p.x,ez=w.z-p.z,R=w.r+.9,f=ex*dx+ez*dz,s=ex*dz-ez*dx;if(f>0&&f<R+1.4&&f<d&&Math.abs(s)<R){const k=(s>0?-1:1)*1.3;dx+=dz*k;dz-=dx*k;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;break;}} // walk around trees and houses
 G.t+=dt;if(d<G.best-.25){G.best=d;G.t=0;}if(G.t>1.1){G.t=0;if(G.tries++){tapStop();return null;}if(!P.air)P.buf=.14;} // stuck: one hop, then give up
 if(!P.air&&G.way){if(T.y>p.y+.6)P.buf=.14;}
 else if(!P.air){const far=!groundAt(p.x+dx*1.25,p.z+dz*1.25,p.y+.3);if((far&&d<8.5)||(T.y>p.y+.5&&d<4.6))P.buf=.14;else if(far){tapStop();toast('Tap the bridge to cross.',1500);return null;}} // jump to a platform that is near, but never walk off the edge
 else if(P.vy<1&&P.jumps<2&&(d>2||p.y<T.y+.4))P.buf=.14;
 if(!(raid&&raid.on)&&C.hold<=0&&d>1.2)C.yaw=lerpA(C.yaw,Math.atan2(-dx,-dz),Math.min(1,dt*1.7)); // the camera follows by itself
 const k=P.air&&d<1.2?d/1.2:1;return {x:dx*k,z:dz*k};}
// ----- PRACTISE MY MISTAKES: a question answered wrong comes back later, until it is right 2 times -----
const missOf=q=>S.miss.find(m=>m.q===q.q&&m.s===q.s);
function noteMiss(q){if(!q||!q.opts||q.noted)return;q.noted=true;const m=missOf(q);if(m){m.n=0;return;}S.miss.push({s:q.s,q:q.q,o:[...q.opts.filter(o=>o.c),...q.opts.filter(o=>!o.c)].slice(0,3).map(o=>String(o.t)),n:0});if(S.miss.length>30)S.miss.shift();save();}
function noteRight(q,first){if(!q||!first||q.noted)return;q.noted=true;const m=missOf(q);if(!m)return;m.n++;if(m.n>=2){S.miss.splice(S.miss.indexOf(m),1);addCoins(15);pop('YOU LEARNED IT! +15','#7dffb0');}save();}
let missLast='';function missQ(subj){const L=S.miss.filter(m=>m.s===subj&&m.q!==missLast);if(!L.length||Math.random()>.2)return null;const m=pick(L);missLast=m.q;return {s:m.s,q:m.q,opts:shuffle(m.o.map((t,i)=>({t,c:i===0})))};}
function openMiss(){const L=S.miss.slice().sort((a,b)=>a.n-b.n).slice(0,8);if(!L.length){openModal('My mistakes','#0f766e');$('mBody').innerHTML='<div class="q">Nothing to practise! 🎉<br><small>When you get a question wrong, it is kept here so you can try it again.</small></div><button class="big green" id="ok">Great!</button>';$('ok').onclick=closeModal;return;}
 let i=0;const next=()=>{if(i>=L.length){openModal('Well done!','#0f766e');$('mBody').innerHTML=`<div class="q">You practised ${L.length} question${L.length>1?'s':''}!<br><small>${S.miss.length?'Get each one right 2 times to clear it. '+S.miss.length+' left.':'All clear. Amazing!'}</small></div><button class="big green" id="ok">Done</button>`;$('ok').onclick=closeModal;SND.win();return;}
  const m=L[i++];quickQ(`Practise ${i} of ${L.length}`,next,{s:m.s,q:m.q,opts:shuffle(m.o.map((t,k)=>({t,c:k===0})))});};next();}
const fixMiss=a=>(Array.isArray(a)?a:[]).filter(m=>m&&SUBJ.includes(m.s)&&typeof m.q==='string'&&Array.isArray(m.o)&&m.o.length===3&&m.o.every(t=>typeof t==='string'&&t)).slice(0,30).map(m=>({s:m.s,q:m.q.slice(0,200),o:m.o.map(t=>t.slice(0,60)),n:clamp(num(m.n)|0,0,1)}));
// ----- BREAK TIMER: for students who play alone. Minutes are set by the teacher (0 = off) -----
const BRKS=[0,20,30,45,60],use={s:0,at:0,ext:0,w:0};try{const u=JSON.parse(localStorage.getItem('abw_use')||'null');if(u&&Date.now()-num(u.at)<600000){use.s=clamp(num(u.s),0,36000);use.ext=num(u.ext)?1:0;}}catch(e){} // 10 minutes away counts as a break
const restLeft=()=>{const t=store('abw_rest')-Date.now();return t>0&&t<360000?t:0;};
function setBrk(v){v=num(v);if(BRKS.includes(v)&&v!==S.brk){S.brk=v;save();}}
function startRest(){store('abw_rest',Date.now()+300000);use.s=0;use.ext=0;keepUse();closeModal();if(home)setEdit(false);soloGate();SND.lvl();}
function keepUse(){try{localStorage.setItem('abw_use',JSON.stringify({s:Math.round(use.s),ext:use.ext,at:Date.now()}));}catch(e){}}
function stepBreak(dt){if(S.mode!=='solo'&&S.mode!=='student')return;if(!S.paused)use.s+=dt;use.w+=dt;if(use.w>10){use.w=0;keepUse();}
 if(S.mode!=='solo'||!S.brk||use.s<S.brk*60||S.paused||modalOpen||raid||run||cine||dun||orbC||tw.cp)return; // never in the middle of a fight or a question
 if(use.ext){startRest();return;}use.ext=1;use.s=S.brk*60-300;keepUse(); // the first time they may choose 5 more minutes
 openModal('⏰ Time for a break!','#0b74cc');$('mBody').innerHTML=`<div class="q">You played for ${S.brk} minutes.<br><small>Stand up, stretch, drink some water and look far away. Your game is saved.</small></div><button class="big green" id="rs">Take a 5-minute break</button><button class="big plain" id="mo">5 more minutes</button>`;$('rs').onclick=startRest;$('mo').onclick=closeModal;SND.lvl();}
// ----- TAKE MY PROGRESS HOME: the whole saved game is packed into a link (and a QR code). No account, no server. -----
const SITE='https://angelsbudkjginstructor-pixel.github.io/angelsbudworld/',b64=u=>{let s='';u.forEach(c=>s+=String.fromCharCode(c));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');},unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(u,T,k)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T(k))).arrayBuffer());
async function packSave(){const o={};KEEP.forEach(k=>o[k]=S[k]);o.miss=S.miss.slice(-10);const u=new TextEncoder().encode(JSON.stringify(o));return window.CompressionStream?'z'+b64(await pipe(u,CompressionStream,'deflate-raw')):'p'+b64(u);}
async function openPack(t){t=String(t||'').trim();const m=t.match(/save=([zp][\w-]+)/)||t.match(/^([zp][\w-]{40,})$/);if(!m||m[1].length>40000)return null;try{let u=unb64(m[1].slice(1));if(m[1][0]==='z')u=await pipe(u,DecompressionStream,'deflate-raw');if(u.length>200000)return null;const j=JSON.parse(new TextDecoder().decode(u));return j&&typeof j==='object'&&typeof j.coins==='number'&&typeof j.xp==='number'?j:null;}catch(e){return null;}}
const rdS=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
function useSave(j){try{const old=localStorage.getItem('abw3');if(old)localStorage.setItem('abw3_before',old);localStorage.setItem('abw3',JSON.stringify(j));noSave=true;location.replace(location.pathname+(TEACH?'?teacher':''));}catch(e){toast('This device could not save the game.');}}
const lvOf=x=>levelOf(num(x));
function askBring(j){const c=rdS('abw3'),row=(t,q)=>`<div class="sv"><b>${t}</b><br>${esc(clean(q.name,14)||'Player')}<br>Level ${lvOf(q.xp)}<br>🪙 ${Math.floor(num(q.coins)).toLocaleString('en')}<br>🐾 ${Object.keys(q.pets||{}).length} pets</div>`;openModal('Bring in this saved game?','#0b74cc');
 $('mBody').innerHTML=`<div class="row" style="flex-wrap:nowrap">${c?row('On this device now',c)+'<div style="font-size:34px;align-self:center">➡️</div>':''}${row('Saved game',j)}</div><p>${c?(num(c.xp)>num(j.xp)?'<b style="color:#c2263d">Careful: the game on this device is further ahead.</b> ':'')+'The saved game will replace the one on this device. You can undo this in Settings.':'Your pets, home and coins will be here.'}</p><button class="big green" id="ys">Yes, use the saved game</button><button class="big plain" id="nn">No, keep this one</button>`;
 $('ys').onclick=()=>useSave(j);$('nn').onclick=()=>{closeModal();history.replaceState(null,'',location.pathname+location.search);};}
let qrL=null;const loadQR=()=>qrL||(qrL=new Promise(r=>{const s=document.createElement('script');s.src='qr.js';s.onload=()=>r(true);s.onerror=()=>r(false);document.head.appendChild(s);}));
async function openCarry(){openModal('Take my progress home','#0b74cc');$('mBody').innerHTML='<div class="q">Getting ready…</div>';const url=SITE+'#save='+await packSave();if(!modalOpen)return;
 $('mBody').innerHTML=`<div id="qr"></div><p id="qrT" class="hide">Scan this with a phone or tablet camera, then open the link.</p><button class="big green" id="cp">Copy my save link</button><p>Paste the link in Google Classroom, WhatsApp or an email to yourself. Open it on your other device. It holds your game as it is <b>now</b>, so make a new one each time.</p><label for="pl">Have a save link? Paste it here</label><div class="row" style="flex-wrap:nowrap"><input id="pl" placeholder="Paste link" autocomplete="off"><button class="blue" id="pg">Bring in</button></div>${localStorage.getItem('abw3_before')?'<button class="big plain" id="un">Undo the last bring-in</button>':''}<div class="msg" id="msg"></div>`;
 $('cp').onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(url);ok=true;}catch(e){const t=document.createElement('textarea');t.value=url;document.body.appendChild(t);t.select();try{ok=document.execCommand('copy');}catch(x){}t.remove();}$('msg').textContent=ok?'✅ Copied! Now paste it somewhere safe.':'Could not copy by itself. Select the link in the box and copy it.';if(!ok){$('pl').value=url;$('pl').select();}};
 $('pg').onclick=async()=>{const j=await openPack($('pl').value);if(j)askBring(j);else $('msg').textContent='That link does not work. Copy the whole link and try again.';};if($('un'))$('un').onclick=()=>{const j=rdS('abw3_before');if(j)askBring(j);};
 if(url.length<1000&&await loadQR()&&$('qr')&&typeof qrcode==='function')try{const q=qrcode(0,'L');q.addData(url,'Byte');q.make();const n=q.getModuleCount(),k=8,c=document.createElement('canvas');c.width=c.height=(n+8)*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.width);x.fillStyle='#000';for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b))x.fillRect((b+4)*k,(a+4)*k,k,k);c.style.cssText='width:min(100%,460px);border-radius:14px';$('qr').appendChild(c);$('qrT').classList.remove('hide');}catch(e){}}
async function checkLink(){if(!/save=/.test(location.hash))return;const j=await openPack(location.hash);if(j)askBring(j);else{$('menuMsg').textContent='This save link does not work. Copy the whole link and try again.';history.replaceState(null,'',location.pathname+location.search);}}
addEventListener('hashchange',checkLink);$('bCarry').onclick=openCarry;
