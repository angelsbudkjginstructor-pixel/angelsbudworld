
/* ---------- 15D. FIVE MORE BOSSES + THEIR ATTACKS (v6) ---------- */
BOSSES.push(
 {id:'eagle',n:'Thunder Eagle',e:'🦅',hits:34,each:13,every:3.6,shield:3,coins:600,pet:'eaglet',sky:'BThunder',col:0xffd23f,size:1.2,atk:['bolts','wave2','rocks','bolts'],tip:'Keep running! Lightning follows you.'},
 {id:'spider',n:'Toxic Spider Queen',e:'🕷️',hits:42,each:14,every:3.5,shield:3,coins:850,pet:'spidey',sky:'BToxic',col:0x7dea2a,size:1.2,atk:['web','minion','slam','wave2'],tip:'Sticky webs make you slow!'},
 {id:'clock',n:'Clockwork Titan',e:'⚙️',hits:50,each:15,every:3.4,shield:4,coins:1200,pet:'ticktock',sky:'BTime',col:0xffa63d,size:1.25,atk:['ringin','beam3','wave2','ringin','rocks'],tip:'Its waves come from outside too!'},
 {id:'pharaoh',n:'Cursed Pharaoh',e:'🔱',hits:60,each:16,every:3.3,shield:4,coins:1700,pet:'mummy',sky:'BSand',col:0x2fd6c3,size:1.3,atk:['hole','lava','bolts','beam2','minion'],tip:'Do not let the magic pull you in!'},
 {id:'galaxy',n:'Galaxy Emperor',e:'🌌',hits:75,each:18,every:3,shield:5,coins:3000,pet:'cosmo',sky:'BGalaxy',col:0x7df9ff,size:1.45,atk:['hole','bolts','beam3','ringin','web','wave2','slam','minion'],tip:'The strongest boss in the universe!'});
const LEVELS=[{n:'Normal',e:'🟢',hp:1,fast:1,prize:1,hurt:1,css:'green'},{n:'Hard',e:'🟠',hp:1.6,fast:.82,prize:2.5,hurt:1,css:''},{n:'Nightmare',e:'🔴',hp:2.5,fast:.68,prize:5,hurt:2,css:'red'}];
function wingPair(g,ws,col,bone,sc,y,z){[-1,1].forEach(s=>{const w=new THREE.Group();w.position.set(s*1.8,y,z);g.add(w);for(let i=0;i<6;i++){const f=mesh(rbox(1.15,5.2-i*.45,.22,.1),i%2?col:bone,s*(1.2+i*1.15),1.9-i*.12,-i*.1,w);f.rotation.z=-s*(.5+i*.12);}w.scale.setScalar(sc);ws.push([w,s]);});}
const gear=(R,m,x,y,z,p,n)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);mesh(cyl(R,R,.5,24),m,0,0,0,g).rotation.x=Math.PI/2;for(let i=0;i<n;i++){const a=i/n*TAU,t=mesh(rbox(R*.34,R*.34,.5,.06),m,Math.cos(a)*R*1.08,Math.sin(a)*R*1.08,0,g);t.rotation.z=a;}mesh(cyl(R*.35,R*.35,.62,16),0x3b2a1a,0,0,0,g).rotation.x=Math.PI/2;return g;};
MODELS.push(()=>{ // Thunder Eagle
 const g=bossBody(),u=g.userData,h=u.h,A=0x27407d,W=0xf4f7ff,Y=M(0xffd23f,{glow:.6});
 mesh(sph(1,24),A,0,4.6,-.6,g).scale.set(2.8,3.2,2.4);mesh(sph(1,20),0x5f86d9,0,4.3,.5,g).scale.set(2,2.6,1.7);mesh(sph(1,26),W,0,8.4,.5,h).scale.set(2.5,2.4,2.4);for(let i=0;i<7;i++){const c=mesh(cone(.45,2.1,6),i%2?Y:W,(i-3)*.55,10.5-Math.abs(i-3)*.18,-.3,h);c.rotation.set(-.55,0,-(i-3)*.18);}
 mesh(cone(.95,2.4,12),0xffa91a,0,7.8,3.4,h).rotation.x=1.9;[-1,1].forEach(s=>{eye(u,sph(.5,14),Y,s*1.1,8.9,2.5);mesh(rbox(1.5,.45,.6,.15),A,s*1.15,9.6,2.5,h).rotation.z=s*.42;fist(g,u,s,4.6,f=>{for(let i=0;i<3;i++)mesh(cone(.42,1.6,8),0xffa91a,(i-1)*.7,-.5,.7,f).rotation.x=2.1;mesh(sph(.9,12),0xffa91a,0,0,0,f);});});
 const ws=[];wingPair(g,ws,A,0x5f86d9,1.25,5.2,-1);const j=halo(0xffe45c,18,.35);j.position.y=7;g.add(j);u.anim=t=>ws.forEach(q=>q[0].rotation.z=q[1]*(Math.sin(t*4)*.38+.1));return g;}
,()=>{ // Toxic Spider Queen
 const g=bossBody(),u=g.userData,h=u.h,A=0x3b2352,B=0x5d3a80,T=M(0x9dff3a,{glow:.85});
 mesh(sph(1,24),A,0,6.4,-3.4,g).scale.set(3.5,3.1,3.6);for(let i=0;i<5;i++)mesh(sph(.6-(i%2)*.15,12),T,Math.sin(i*1.9)*1.7,8.8-i*.25,-3.8+Math.cos(i*1.9)*1.2,g,false);mesh(sph(1,24),B,0,6.2,1,h).scale.set(2.7,2.3,2.4);
 for(let i=0;i<8;i++){const s=i%2?1:-1,k=i>>1;eye(u,sph([.62,.42,.32,.26][k],12),T,s*[.75,1.65,.65,1.45][k],[6.5,6.9,7.6,7.7][k],[3.25,2.75,2.9,2.45][k]);}
 [-1,1].forEach(s=>{const f=mesh(cone(.32,1.6,8),0xf4eaff,s*.6,4.5,3.1,h);f.rotation.x=Math.PI;});mesh(cyl(.95,.8,.6,16),M(0xffc21a,{glow:.4}),0,8.5,.8,h);for(let i=0;i<5;i++){const a=i/5*TAU;mesh(cone(.22,.8,4),M(0xffc21a,{glow:.4}),Math.cos(a)*.8,9.1,.8+Math.sin(a)*.8,h);}
 const L=[];for(let i=0;i<8;i++){const s=i%2?1:-1,k=i>>1,r=new THREE.Group();r.position.set(s*2,6,-.6+k*.3);r.rotation.y=-s*(k-1.5)*.55;g.add(r);const a=mesh(cyl(.3,.42,5,8),A,s*2,1.4,0,r);a.rotation.z=-s*1;const b=mesh(cyl(.1,.3,7,8),B,s*5,-.7,0,r);b.rotation.z=s*.38;mesh(sph(.45,10),T,s*4.1,2.7,0,r,false);L.push([r,s,k]);}
 u.anim=t=>L.forEach(q=>{q[0].rotation.z=Math.sin(t*3+q[2]*1.6+(q[1]>0?0:1.5))*.12;});return g;}
,()=>{ // Clockwork Titan
 const g=bossBody(),u=g.userData,h=u.h,A=0xb8733a,B=0x7a4a22,GO=M(0xffc24a,{glow:.25}),C=M(0x5fe0ff,{glow:.8});
 mesh(cyl(3.6,3.6,2.6,32),A,0,7,0,h).rotation.x=Math.PI/2;mesh(tor(3.4,.42),GO,0,7,1.3,h);mesh(cyl(3.1,3.1,.2,32),0xfff4da,0,7,1.35,h,false).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i/12*TAU;mesh(rbox(.2,i%3?.35:.65,.15,.05),B,Math.sin(a)*2.65,7+Math.cos(a)*2.65,1.5,h,false).rotation.z=-a;}
 const hs=[[1.5,.3],[2.2,.2]].map(q=>{const p=new THREE.Group();p.position.set(0,7,1.62);h.add(p);mesh(rbox(q[1],q[0],.12,.05),0x2b2b45,0,q[0]/2,0,p,false);return p;});[-1,1].forEach(s=>{eye(u,cyl(.55,.55,.3,20),C,s*1.15,7.9,1.6).rotation.x=Math.PI/2;mesh(cyl(.5,.7,2.4,12),B,s*2.1,10.8,0,h);mesh(cyl(.75,.75,.4,12),GO,s*2.1,12,0,h);
  fist(g,u,s,6.3,f=>{mesh(rbox(2.3,2.1,2.1,.35),A,0,0,0,f);u['g'+s]=gear(1.05,GO,0,.1,1.25,f,8);});});mesh(rbox(2.2,.5,.3,.1),0x2b2b45,0,5.7,1.55,h,false);
 const G1=gear(2.2,GO,-3.4,9.4,-1.4,h,12),G2=gear(1.7,A,3.5,4.6,-1.4,h,10);mesh(cone(2,2.6,12),B,0,3,0,h).rotation.x=Math.PI;
 u.anim=t=>{hs[0].rotation.z=-t*.6;hs[1].rotation.z=-t*3;G1.rotation.z=t;G2.rotation.z=-t*1.3;[-1,1].forEach(s=>u['g'+s].rotation.z=t*2*s);};return g;}
,()=>{ // Cursed Pharaoh
 const g=bossBody(),u=g.userData,h=u.h,GO=M(0xffc21a,{glow:.3}),B=0x1c4fa8,T=M(0x2fffe0,{glow:.95}),W=0xe9dcbc;
 for(let i=0;i<5;i++){const m=mesh(rbox(4.2-i*.35,1,3-i*.2,.35),i%2?W:0xd6c597,Math.sin(i)*.12,4.9-i*.95,-.2,g);m.rotation.y=i*.12;}
 for(let i=0;i<8;i++){const k=i<4;[-1,1].forEach(s=>mesh(rbox(1.15,.72,2.3,.18),i%2?B:GO,s*(2.15+i*.14),9.7-i*.68,-.3,h));}mesh(rbox(4.6,1.5,2.9,.5),GO,0,10.4,-.1,h);mesh(rbox(3.7,4,3,.9),0xd9a55c,0,7.9,.4,h);
 [-1,1].forEach(s=>{eye(u,sph(.45,14),T,s*.9,8.3,1.85).scale.x=1.4;mesh(rbox(1.5,.22,.2,.08),0x17162a,s*.95,8.95,1.92,h,false).rotation.z=s*.15;mesh(rbox(.9,.18,.2,.07),0x17162a,s*1.6,8.1,1.8,h,false).rotation.z=-s*.3;});mesh(rbox(1.3,.3,.3,.1),0x7a3b1f,0,6.9,1.9,h,false);mesh(cyl(.35,.25,2,10),GO,0,5.4,1.7,h);mesh(cyl(.22,.4,1.6,8),GO,0,11.6,1.2,h);mesh(sph(.42,10),GO,0,12.4,1.4,h);
 [-1,1].forEach(s=>fist(g,u,s,5.8,f=>{mesh(sph(1.15,16),W,0,0,0,f);for(let i=0;i<3;i++)mesh(tor(1.12-i*.12,.13),0xd6c597,0,-.4+i*.45,0,f).rotation.x=1.5;if(s>0){mesh(cyl(.2,.2,8,10),GO,0,1.6,1.2,f);const k=mesh(tor(.85,.2),T,0,6.2,1.2,f);k.scale.y=1.3;}}));const sc=[];for(let i=0;i<6;i++){const o=mesh(G('octa',()=>new THREE.OctahedronGeometry(1)),T,0,0,0,g,false);o.scale.set(.3,.6,.3);sc.push(o);}const j=halo(0x2fffe0,16,.35);j.position.y=8;g.add(j);
 u.anim=t=>sc.forEach((o,i)=>{const a=-t*1.2+i/6*TAU;o.position.set(Math.cos(a)*5.4,8+Math.sin(t*2+i*2)*1.2,Math.sin(a)*5.4);});return g;}
,()=>{ // Galaxy Emperor
 const g=bossBody(),u=g.userData,h=u.h,D=0x120b3a,C=M(0x7df9ff,{glow:.95}),V=M(0xb06bff,{glow:.6}),GO=M(0xffe27a,{glow:.55});
 mesh(sph(1,30),M(0x2a1470,{glow:.35}),0,7.3,0,h).scale.set(3.5,3.6,3.2);for(let i=0;i<46;i++){const y=1-i/23,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.4;mesh(sph(.07+.06*(i%3),6),i%4?C:GO,Math.cos(a)*r*3.52,7.3+y*3.62,Math.sin(a)*r*3.22,h,false);}
 [-1,1].forEach(s=>{const e=eye(u,sph(.75,16),C,s*1.35,7.8,2.75);e.scale.set(1.15,1,.7);e.rotation.z=s*.3;mesh(rbox(2,.45,.5,.15),D,s*1.4,9,2.75,h).rotation.z=s*.35;fist(g,u,s,6.6,f=>{mesh(sph(1.35,20),s>0?0xff7ac0:0x4fb8ff,0,0,0,f);const r=mesh(tor(2.05,.18),GO,0,0,0,f);r.rotation.x=1.25;r.scale.z=.6;});});mesh(rbox(2.4,.4,.4,.15),C,0,5.7,2.75,h,false);
 mesh(cyl(2.5,2,1,24),GO,0,10.7,0,h);for(let i=0;i<8;i++){const a=i/8*TAU;mesh(cone(.42,i%2?1.5:2.4,5),GO,Math.cos(a)*2.2,i%2?11.7:12.1,Math.sin(a)*2.2,h);mesh(sph(.2,8),[C,V][i%2],Math.cos(a)*2.2,i%2?12.5:13.4,Math.sin(a)*2.2,h,false);}
 const rg=[[5.4,.2,V,.35],[6.4,.13,C,-.3]].map(q=>{const p=new THREE.Group();p.position.y=7.2;p.rotation.z=q[3];g.add(p);const r=mesh(tor(q[0],q[1]),q[2],0,0,0,p,false);r.rotation.x=Math.PI/2;const m=mesh(sph(.6,14),q[2]===V?0xffb300:0x1fc97a,q[0],0,0,p);return [p,m,q[0]];});const cape=mesh(cone(3.4,6.5,24),D,0,2.6,-.6,g);cape.scale.z=.7;const j=halo(0xb06bff,26,.45);j.position.set(0,7.5,-2);g.add(j);
 u.anim=t=>rg.forEach((q,i)=>{const a=t*(i?1.5:-1.1);q[1].position.set(Math.cos(a)*q[2],0,Math.sin(a)*q[2]);q[0].rotation.x=Math.sin(t*.6+i)*.2;});return g;});
Object.assign(ATK,{
 // lightning that follows the player
 bolts(r,a){const n=calm()?2:a?7:5;for(let i=0;i<n;i++)r.later.push({t:.05+i*(calm()?1.1:.5),f:()=>{const x=me.position.x+P.vx*.25,z=me.position.z+P.vz*.25,w=new THREE.Mesh(G('warnS',()=>new THREE.CircleGeometry(1.9,28)),redM(.4));w.rotation.x=-Math.PI/2;w.position.set(x,.11,z);world.add(w);r.zaps.push({w,x,z,t:0,d:calm()?1.5:.85});}});},
 // sticky webs: no damage, but slow
 web(r,a){for(let i=0;i<(a?6:4);i++){const q=Math.random()*TAU,d=8+Math.random()*12,x=i?BB.x+Math.cos(q)*d:me.position.x,z=i?BB.z+Math.sin(q)*d:me.position.z,g=new THREE.Group();g.position.set(x,.12,z);const m=new THREE.MeshBasicMaterial({color:lin(r.B.id==='spider'?0xd6ffb0:0xd9c8ff),transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false});for(let k=0;k<3;k++){const c=new THREE.Mesh(G('wr'+k,()=>new THREE.RingGeometry(.9+k*.9,1.03+k*.9,8)),m);c.rotation.x=-Math.PI/2;g.add(c);}for(let k=0;k<4;k++){const b=new THREE.Mesh(G('wb',()=>new THREE.PlaneGeometry(6,.12)),m);b.rotation.set(-Math.PI/2,0,k*Math.PI/4);g.add(b);}world.add(g);r.webs.push({g,x,z,t:calm()?4:8});}SFX.web();if(!r.tw)toast('Sticky webs! Jump to get across.',1700);r.tw=1;},
 // a wave that starts outside and closes in
 ringin(r){SFX.close();const m=new THREE.Mesh(G('wave',()=>new THREE.TorusGeometry(1,.035,8,72)),redM(1));m.rotation.x=Math.PI/2;m.position.set(BB.x,.45,BB.z);world.add(m);r.rings.push({m,r:24,back:1});},
 beam3(r,a){ATK.beam(r,a,3);},
 // magic that pulls the player to the boss
 hole(r){if(calm())return ATK.wave(r);r.pull=4.2;SFX.hole();toast('It is pulling you in! Run away!',1800);}});
function stepMore(r,dt){const p=me.position,dx=p.x-BB.x,dz=p.z-BB.z,d=Math.hypot(dx,dz)||1;
 r.zaps=r.zaps.filter(q=>{q.t+=dt;q.w.material.opacity=.25+.25*Math.sin(q.t*26);if(q.t<q.d)return true;world.remove(q.w);const b=new THREE.Mesh(G('zb',()=>new THREE.CylinderGeometry(.35,.9,30,8,1,true)),glowM(0xfff27a,.95));b.position.set(q.x,15,q.z);world.add(b);setTimeout(()=>world.remove(b),140);burst(q.x,.5,q.z,[0xfff27a,0xffffff],14,8);SFX.zap();if(Math.hypot(p.x-q.x,p.z-q.z)<1.95&&p.y<4)hurt('Keep moving!');return false;});
 r.slow=false;r.webs=r.webs.filter(q=>{q.t-=dt;q.g.scale.setScalar(Math.min(1,q.t));if(Math.hypot(p.x-q.x,p.z-q.z)<2.7&&p.y<.4)r.slow=true;if(q.t<=0){world.remove(q.g);return false;}return true;});
 if(r.pull>0){r.pull-=dt;p.x-=dx/d*dt*5.6;p.z-=dz/d*dt*5.6;for(let i=0;i<2;i++){const a=Math.random()*TAU,q=10+Math.random()*12;puff(BB.x+Math.cos(a)*q,.6+Math.random()*2,BB.z+Math.sin(a)*q,r.B.col,{vx:-Math.cos(a)*12,vz:-Math.sin(a)*12,g:0,life:.8,s:.28});}if(d<6.6)hurt('Too close!');}}

/* ---------- 15E. DAILY GIFT + "NEW UPDATE" MESSAGES ---------- */
const NEWS=['🖱️ Click the game once, then just move the mouse to look. No holding!','⌨️ Or press ← → to turn','🟢 Lost the internet? You now go back to your class by yourself','🔊 Every boss has its own voice, and every attack has its own sound','🏁 Race your class! Right answers give a speed boost','🏘️ Visit your friends and give their home a ❤️ or ⭐','🙈 Hide and seek: turn into a bush, a lamp or a chair','⚽ Football in town. Can you score?','🕺 Press G to dance, press Q to throw a snowball'];
const DAILY=[60,100,150,200,300,400,800];
function showNews(after){openModal('🎉 New update! Version '+CFG.version,'#c2410c');$('mBody').innerHTML='<div style="font-size:20px;font-weight:500;line-height:1.7">'+NEWS.map(n=>'⭐ '+n).join('<br>')+'</div><button class="big green" id="ok">Get my update gift: 🪙 300</button>';$('ok').onclick=()=>{S.seen=CFG.version;addCoins(300);SND.win();burst(me.position.x,me.position.y+3,me.position.z,PARTY,60,10);closeModal();if(after)after();};$('mClose').onclick=()=>$('ok')&&$('ok').click();}
function dailyGift(){if(S.day.d===today())return;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate(),n=S.day.d===ys?S.day.n%7+1:1;
 openModal('Daily gift','#0f9d58');$('mBody').innerHTML='<div class="q" style="font-size:20px">Come back every day for a bigger gift!</div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(84px,1fr))">'+DAILY.map((c,i)=>`<div class="it${i+1===n?' on':''}" style="${i+1<n?'opacity:.45':''}"><small>Day ${i+1}</small><div class="e" style="font-size:36px">${i+1<n?'✅':i===6?'🏆':'🎁'}</div><small>🪙 ${c}</small></div>`).join('')+`</div><button class="big green" id="ok">Open day ${n} gift</button>`;
 $('ok').onclick=()=>{if(S.day.d!==today()){S.day={d:today(),n};addCoins(DAILY[n-1]);SND.win();pop('+'+DAILY[n-1]+' 🪙','#ffe27a');}closeModal();};}
function greet(){if(S.mode==='menu'||S.mode==='teacher'||raid||run||dun||modalOpen)return;if(S.seen<CFG.version&&S.xp>0){showNews(()=>setTimeout(dailyGift,500));}else{S.seen=CFG.version;dailyGift();}save();}
// every few minutes the game looks for a newer version and shows a button to refresh
let newV=0;function checkUpdate(){fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&num(j.version)>CFG.version){newV=num(j.version);$('upd').classList.remove('hide');}}).catch(()=>{});}
if(/^http/.test(location.protocol)){setTimeout(checkUpdate,4000);setInterval(checkUpdate,240000);}
$('upd').onclick=()=>{saveNow();location.replace(location.pathname+'?v='+newV+(TEACH?'&teacher':''));};
