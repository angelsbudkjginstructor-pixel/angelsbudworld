
/* ---------- 15Y. BETTER BOSS FIGHTS (v19): power move, dizzy boss, angry form, team combo ----------
   Every hit still comes from right answers:
   - POWER BAR: right answers fill it. When it is full, the student taps for a FINISHER (a big hit with a short cutscene).
   - DIZZY: 4 right answers in a row and the boss falls dizzy for some seconds. Tap to hit it (close to the boss counts double).
   - ANGRY FORM: at half health the boss changes and uses one new attack that only this boss has (RAGE below).
   - TEAM COMBO: in class, right answers from 3 students (2 in a small class) within 6 seconds make one giant shot together.
   Numbers to change: FT. */
const FT={power:24,first:6,row:4,dizzy:6.5,taps:12,fin:5,smash:3,hp:1.9,team:6,rest:10};
BOSSES.forEach(b=>b.hits=Math.round(b.hits*FT.hp)); // the new moves hit hard, so every boss has more health
const FIN={none:['STAR CANNON','star',0x5fe0ff],bubble:['MEGA BUBBLE','bub',0x9be7ff],fire:['FIRE DRAGON','drag',0xff6a1a],ice:['ICE STORM','ice',0x8fd8ff],thunder:['THUNDER STRIKE','bolt',0xffe45c],galaxy:['GALAXY CRASH','gal',0xb06bff]};
const gunPow=r=>r.gun[3]*(1+pow('power'));
// ----- a right answer (orb or final power) -----
function rightHit(r,first){r.rt=(r.rt||0)+1;r.str=(r.str||0)+1;const was=r.pw||0;r.pw=Math.min(100,was+FT.power+(first?FT.first:0));if(was<100&&r.pw>=100){SFX.power();pop('POWER READY!','#ffe45c');}if(r.str>=FT.row&&!r.dz){r.str=0;r.dzW=true;}}
// ----- the one button: power bar, FINISHER or TAP -----
function fightKey(){const r=raid;if(!r||!r.on||S.paused||modalOpen||r.sig||r.fin||r.stun>0)return;if(r.dz)tapBoss(r);else if((r.pw||0)>=100&&r.t>2.2)startFin(r);}
let fbK='';function drawFb(r){const b=$('fb'),show=r&&r.on&&!r.sig&&!r.fin&&r.t>2.2,m=!show?'':r.dz?'tap':r.pw>=100?'go':'bar',k=m+(m==='bar'?Math.round(r.pw||0):'');if(k===fbK)return;fbK=k;b.classList.toggle('hide',!m);if(!m)return;b.className=m;b.innerHTML=m==='tap'?'<kbd>F</kbd>👊 TAP!':m==='go'?'<kbd>F</kbd>⚡ '+FIN[S.blaster][0]+'!':`<i style="width:${r.pw||0}%"></i><span>⚡ Power</span>`;b.setAttribute('aria-label',m==='bar'?'Power '+Math.round(r.pw||0)+' percent':'Fight');}
$('fb').addEventListener('pointerdown',e=>{e.preventDefault();audio();fightKey();});$('fb').onclick=e=>{if(e.detail===0)fightKey();}; // detail 0 = keyboard
// ----- DIZZY -----
function dizzyOn(r){r.dzW=false;clearOrbs();hideQ();clearHaz(r);const g=new THREE.Group();for(let i=0;i<5;i++){const s=starG();s.scale.setScalar(.75);s.position.set(Math.cos(i*TAU/5)*4,0,Math.sin(i*TAU/5)*4);g.add(s);}g.position.set(BB.x,13*r.B.size,BB.z);world.add(g);r.dz={g,t:calm()?12:FT.dizzy,m:0,need:calm()?1:FT.taps,last:-9};SFX.ko();shakeCam(.6);pop('DIZZY!','#ffe45c');toast(calm()?'The boss is dizzy! Tap once for a big hit.':'The boss is dizzy! Run close and tap fast!',2600);}
function tapBoss(r){const z=r.dz;if(!z||z.done||r.t-z.last<.09)return;z.last=r.t;const near=Math.hypot(me.position.x-BB.x,me.position.z-BB.z)<11;z.m+=near?2:1;me.userData.arms[1].rotation.x=-2.4;SFX.squash();r.hit=.18;shakeCam(.12);const a=Math.atan2(me.position.z-BB.z,me.position.x-BB.x);burst(BB.x+Math.cos(a)*4.5,3+Math.random()*5,BB.z+Math.sin(a)*4.5,[r.gun[4],0xffffff,0xffe45c],near?16:8,8);if(z.m>=z.need){z.done=true;z.t=Math.min(z.t,.7);smash(r,1);}}
function smash(r,f){const n=Math.max(1,Math.round(FT.smash*gunPow(r)*f));pop('SMASH!','#ffb14a');hitsNow.push({b:new THREE.Group(),n,big:true,c:0xffb14a});}
function dizzyOff(r){if(!r.dz)return;drop(r.dz.g);r.dz=null;bossM.rotation.z=0;r.at=Math.max(r.at,2.2);r.qt=.8;}
// ----- FINISHER: charge, fly, hit -----
function finShape(k,c){const g=new THREE.Group(),m=M(c,{glow:.9});
 if(k==='star'){const s=starG();s.scale.setScalar(3.2);g.add(s);}
 else if(k==='bub'){g.add(new THREE.Mesh(sph(2.8,24),glowM(c,.55)));mesh(sph(.5,12),0xffffff,-1,1.2,1.9,g,false);}
 else if(k==='ice')for(let i=0;i<9;i++){const o=mesh(cone(.55,4.2,6),m,Math.cos(i*2.4)*1.9,Math.sin(i*1.7)*1.6,Math.sin(i*2.4)*1.9,g,false);o.rotation.x=Math.PI/2;}
 else if(k==='bolt')for(let i=0;i<4;i++){const o=mesh(zapGeo(),m,0,0,0,g,false);o.scale.setScalar(2.4);o.rotation.y=i*Math.PI/4;}
 else if(k==='gal'){mesh(sph(1.5,20),0xffffff,0,0,0,g,false);for(let i=0;i<4;i++){const o=mesh(tor(2.2+i*.5,.16),M([c,0xff4fd8,0x5fe0ff,0xffe45c][i],{glow:.9}),0,0,0,g,false);o.rotation.set(1.2+i*.25,i*.5,0);}}
 else{ // a dragon made of fire: head in front, body follows the path
  const h=new THREE.Group();mesh(rbox(2,1.5,2.4,.5),m,0,0,0,h,false);mesh(rbox(1.4,.8,1.5,.3),M(0xffa21a,{glow:.9}),0,-.25,1.6,h,false);[-1,1].forEach(s=>{mesh(sph(.28,10),M(0xffffff,{glow:1}),s*.65,.5,1.1,h,false);mesh(cone(.32,1.5,7),M(0xffd23f,{glow:.9}),s*.65,1.2,-.5,h,false).rotation.x=-.7;});g.add(h);g.userData.tail=[];for(let i=0;i<9;i++)g.userData.tail.push(mesh(sph(1.05-i*.09,12),M(i%2?0xffa21a:c,{glow:.9}),0,0,0,g,false));}
 g.add(halo(c,11,.8));return g;}
function startFin(r){const F=FIN[S.blaster]||FIN.none,a=Math.atan2(me.position.z-BB.z,me.position.x-BB.x);r.pw=0;clearHaz(r);closeModal();const g=finShape(F[1],F[2]);g.scale.setScalar(.1);world.add(g);r.fin={g,t:0,a,F,x:me.position.x,z:me.position.z};P.vx=P.vz=0;me.rotation.y=Math.atan2(BB.x-me.position.x,BB.z-me.position.z);orbs.forEach(o=>o.g.visible=false);document.body.classList.add('cut','fincut');C.snap=true;$('toast').classList.add('hide');
 $('sig').className='fin';$('sig').innerHTML=`<div class="bar1"></div><div class="ttl"><small>${esc(S.name==='Player'?'You':S.name)} ${S.name==='Player'?'use':'uses'}</small><b style="color:#${F[2].toString(16).padStart(6,'0')}">${F[0]}</b></div><div class="bar2"></div>`;SFX.charge();SFX.launch();drawFb(null);}
function stepFin(dt,t){const r=raid,f=r.fin,g=f.g,z=r.B.size,U=me.userData,sky=f.F[1]==='bolt'||f.F[1]==='gal';f.t+=dt;r.inv=1.5;U.arms.forEach(a=>a.rotation.x=-2.9);bossM.rotation.y=lerpA(bossM.rotation.y,Math.atan2(f.x-BB.x,f.z-BB.z),.1);
 const S0=sky?new THREE.Vector3(BB.x+Math.cos(f.a)*3,24*z,BB.z+Math.sin(f.a)*3):new THREE.Vector3(f.x,6.4,f.z),E0=new THREE.Vector3(BB.x,7*z,BB.z),k=clamp((f.t-1.1)/.55,0,1);
 if(f.t<1.1){g.position.copy(S0);g.scale.setScalar(.1+f.t/1.1*(sky?1.5:.95));for(let i=0;i<3;i++){const a=Math.random()*TAU,q=4+Math.random()*5,x=S0.x+Math.cos(a)*q,y=S0.y-3+Math.random()*7,w=S0.z+Math.sin(a)*q;puff(x,y,w,pick([f.F[2],0xffffff]),{vx:(S0.x-x)*2,vy:(S0.y-y)*2,vz:(S0.z-w)*2,g:0,life:.45,s:.32});}}
 else if(!f.hit){if(!f.go){f.go=true;SFX.shot(true);}g.position.lerpVectors(S0,E0,k*k);if(!sky)g.position.y+=Math.sin(k*Math.PI)*3;for(let i=0;i<3;i++)puff(g.position.x+(Math.random()-.5)*3,g.position.y+(Math.random()-.5)*3,g.position.z+(Math.random()-.5)*3,pick([f.F[2],0xffffff]),{g:0,life:.6,s:.5});
  if(k>=1){f.hit=true;g.visible=false;shakeCam(1.1);flash();SFX.crash(true);burst(BB.x,7*z,BB.z,[f.F[2],0xffffff,0xffe45c],120,19);land({b:new THREE.Group(),n:Math.max(3,Math.round(FT.fin*gunPow(r))),big:true,c:f.F[2]});if(!raid||!raid.on||!r.fin)return;}}
 g.rotation.y=f.F[1]==='drag'||f.F[1]==='ice'?Math.atan2(BB.x-f.x,BB.z-f.z):g.rotation.y+dt*5;if(g.userData.tail){f.path=(f.path||[]);f.path.unshift(g.position.clone());const inv=g.rotation.y,sc=g.scale.x;g.userData.tail.forEach((b,i)=>{const q=f.path[Math.min(f.path.length-1,(i+1)*2)],dx=q.x-g.position.x,dz=q.z-g.position.z,c=Math.cos(-inv),s=Math.sin(-inv);b.position.set((dx*c+dz*s)/sc+Math.sin(t*9+i)*.35,(q.y-g.position.y)/sc,(-dx*s+dz*c)/sc-(i+1)*.75);});}
 if(f.t>2.5)endFin(r);}
function endFin(r){if(!r.fin)return;drop(r.fin.g);r.fin=null;$('sig').className='hide';$('sig').innerHTML='';document.body.classList.remove('cut','fincut');orbs.forEach(o=>o.g.visible=true);r.inv=Math.max(r.inv,1.5);r.at=Math.max(r.at,1.5);C.snap=true;}
// ----- ANGRY FORM -----
function formOn(r){r.form=true;clearHaz(r);r.at=2.6;r.n=0;const g=new THREE.Group(),m=M(0xff2d4f,{glow:.9});for(let i=0;i<8;i++){const a=i/8*TAU,c=mesh(cone(.5,2.6,6),i%2?m:0x2a1030,Math.cos(a)*4.6,7+Math.sin(i*2)*.7,Math.sin(a)*4.6,g,false);c.rotation.set(Math.sin(a)*1.1,0,-Math.cos(a)*1.1);}g.add(Object.assign(halo(0xff2d4f,17,.4)));g.children[8].position.y=7;bossM.add(g);r.fg=g;bossM.userData.sc=bossM.scale.x;tintArena(0xff2d4f);shakeCam(1);flash();pop('ANGRY FORM!','#ff6b81');burst(BB.x,7,BB.z,[0xff2d4f,0xffffff,r.B.col],110,17);toast(r.B.n+' is angry! Watch out for a new attack.',2800);}
function formOff(r){if(!r.fg)return;const g=r.fg;r.fg=null;if(g.parent)g.parent.remove(g);bossM.scale.setScalar(bossM.userData.sc||1);tintArena(r.B.col);}
// ----- THE NEW ATTACKS: spots (red circles), balls and green safe circles -----
const slowF=()=>calm()?1.7:1;
function rSpot(r,x,z,rad,d,w){const m=new THREE.Mesh(G('warn',()=>new THREE.CircleGeometry(2.4,32)),redM(0));m.rotation.x=-Math.PI/2;m.scale.setScalar(rad/2.4);m.position.set(x,.11,z);world.add(m);r.rg.push({k:'spot',m,x,z,rad,t:-(w||0)*slowF(),d:d*slowF()});}
function rBall(r,x,z,rad,vx,vz,home,life,mk){const g=mk();g.position.set(x,rad,z);world.add(g);const q=calm()?.6:1;r.rg.push({k:'ball',m:g,x,z,rad,vx:vx*q,vz:vz*q,home:home*q,t:0,d:life});}
function rSafe(r,d,w){const a=Math.atan2(me.position.z-BB.z,me.position.x-BB.x)+(Math.random()<.5?-1:1)*(.55+Math.random()*.3),x=BB.x+Math.cos(a)*14,z=BB.z+Math.sin(a)*14,g=new THREE.Group(),f=new THREE.Mesh(G('rgf',()=>new THREE.RingGeometry(5,23.2,64)),redM(0)),s=new THREE.Mesh(G('warn',()=>new THREE.CircleGeometry(2.4,32)),new THREE.MeshBasicMaterial({color:lin(0x3ddc84),transparent:true,opacity:.85,depthWrite:false,fog:false})),h=halo(0x3ddc84,9,.8);f.rotation.x=s.rotation.x=-Math.PI/2;f.position.set(BB.x,.1,BB.z);s.position.set(x,.16,z);s.scale.setScalar(1.5);h.position.set(x,1.5,z);g.add(f,s,h);g.visible=false;world.add(g);r.rg.push({k:'safe',m:g,f,x,z,rad:3.6,t:-(w||0)*slowF(),d:d*slowF()});}
const meA=()=>Math.atan2(me.position.z-BB.z,me.position.x-BB.x),meD=()=>Math.hypot(me.position.x-BB.x,me.position.z-BB.z),half=(n)=>calm()?Math.ceil(n/2):n;
const RAGE=[
 ['PINBALL','Dodge the bouncing balls!',r=>{for(let i=0;i<half(3);i++){const a=meA()+2+i*1.1;rBall(r,BB.x+Math.cos(a)*9,BB.z+Math.sin(a)*9,1.1,Math.cos(a+1)*11,Math.sin(a+1)*11,0,6,()=>{const g=new THREE.Group();mesh(sph(1.1,16),M([0xff4f8a,0x5fe0ff,0xffd23f][i],{glow:.8}),0,0,0,g);return g;});}}],
 ['FIRE CHAIN','Step out of the burning ring!',r=>{const a=meA(),d=clamp(meD(),9,20);for(let i=0;i<half(12);i++)rSpot(r,BB.x+Math.cos(a+i*TAU/half(12))*d,BB.z+Math.sin(a+i*TAU/half(12))*d,2.7,1.5,i*.13);}],
 ['GIANT SNOWBALL','It follows you! Keep running!',r=>{const a=meA();rBall(r,BB.x+Math.cos(a)*6,BB.z+Math.sin(a)*6,1.9,0,0,6.3,5.5,()=>{const g=new THREE.Group();mesh(sph(1.9,18),0xf2fbff,0,0,0,g);for(let i=0;i<6;i++)mesh(sph(.4,8),0xbfe6ff,Math.sin(i*2)*1.6,Math.cos(i*2)*1.5,Math.sin(i*5)*.9,g,false);return g;});}],
 ['TIDAL WAVE','Run to the green circle!',r=>rSafe(r,2.9)],
 ['FIRE BREATH','Run between the flames!',r=>{const a=meA();[-.5,0,.5].forEach((o,j)=>{if(calm()&&j!==1)return;for(let i=0;i<5;i++)rSpot(r,BB.x+Math.cos(a+o)*(6.5+i*3.7),BB.z+Math.sin(a+o)*(6.5+i*3.7),2.2,1.25,i*.2);});}],
 ['STORM CHASE','Lightning follows you! Do not stop!',r=>{for(let i=0;i<half(6);i++)r.later.push({t:i*.5*slowF()+.05,f:()=>rSpot(r,me.position.x,me.position.z,2.6,.95)});}],
 ['BABY SPIDERS','They run after you! Keep moving!',r=>{for(let i=0;i<half(3);i++){const a=meA()+(i-1)*1.1;rBall(r,BB.x+Math.cos(a)*6,BB.z+Math.sin(a)*6,.8,0,0,5.2+i*.9,5.5,()=>{const g=new THREE.Group();mesh(sph(.8,14),0x2a3a1a,0,0,0,g);[-1,1].forEach(s=>{mesh(sph(.18,8),M(0xff4f6d,{glow:1}),s*.3,.3,.7,g,false);for(let j=0;j<3;j++)mesh(cyl(.07,.07,1.3),0x2a3a1a,s*.95,-.1,(j-1)*.5,g,false).rotation.z=s*.9;});return g;});}}],
 ['TIME BOMB','Run to the green circle, two times!',r=>{rSafe(r,2.7);if(!calm())r.later.push({t:3.1,f:()=>rSafe(r,2.6)});}],
 ['SAND TRAP','Get out through the gap!',r=>{const p=me.position,x=clamp(p.x,BB.x-17,BB.x+17),z=clamp(p.z,BB.z-17,BB.z+17),a=Math.random()*TAU;for(let i=1;i<9;i++)rSpot(r,x+Math.cos(a+i*TAU/10)*5.2,z+Math.sin(a+i*TAU/10)*5.6,1.9,1.6,0);rSpot(r,x,z,4.2,2.3,.4);}],
 ['SUPERNOVA','Run to the green circle!',r=>{rSafe(r,2.8);if(!calm())for(let i=0;i<12;i++){const a=meA()+i*.55,d=7+i*1.2;rSpot(r,BB.x+Math.cos(a)*d,BB.z+Math.sin(a)*d,2,1.1,3.1+i*.12);}}]];
function clearRg(r){r.rg.forEach(q=>drop(q.m));r.rg=[];}
function stepRg(r,dt,t){const p=me.position;r.rg=r.rg.filter(q=>{q.t+=dt;if(q.t<0)return true;const d=Math.hypot(p.x-q.x,p.z-q.z),e=q.t/q.d;
 if(q.k==='spot'){q.m.material.opacity=.2+e*.35+.08*Math.sin(t*20);if(e<1)return true;const c=[r.B.col,0xffffff,SIGS[r.k].c];for(let i=0;i<3;i++)burst(q.x,.5+i*1.6,q.z,c,6,5+i);SFX.zap();if(d<q.rad&&p.y<2.6)hurt('Move out of the red circles!');drop(q.m);return false;}
 if(q.k==='safe'){q.m.visible=true;q.f.material.opacity=.1+e*.42+.05*Math.sin(t*14);if(e<1)return true;SFX.slam();shakeCam(.6);for(let i=0;i<14;i++){const a=i/14*TAU;burst(BB.x+Math.cos(a)*14,.6,BB.z+Math.sin(a)*14,[SIGS[r.k].c,0xffffff],6,9);}if(d>q.rad+.4)hurt('Next time, stand in the green circle!');else{pop('SAFE!','#8dffb8');}drop(q.m);return false;}
 if(q.home){const L=d||1,s=q.home;q.vx+=((p.x-q.x)/L*s-q.vx)*Math.min(1,dt*2.6);q.vz+=((p.z-q.z)/L*s-q.vz)*Math.min(1,dt*2.6);}
 q.x+=q.vx*dt;q.z+=q.vz*dt;const bx=q.x-BB.x,bz=q.z-BB.z,R=Math.hypot(bx,bz)||1,out=R>22-q.rad,inn=R<5+q.rad;if(out||inn){const n=(q.vx*bx+q.vz*bz)/R;if(out?n>0:n<0){q.vx-=2*n*bx/R;q.vz-=2*n*bz/R;}const w=out?22-q.rad:5+q.rad;q.x=BB.x+bx/R*w;q.z=BB.z+bz/R*w;}
 q.m.position.set(q.x,q.rad+(q.rad<1?Math.abs(Math.sin(t*11))*.25:0),q.z);if(q.rad<1)q.m.rotation.y=Math.atan2(q.vx,q.vz);else{q.m.rotation.x+=q.vz*dt/q.rad;q.m.rotation.z-=q.vx*dt/q.rad;}
 if(d<q.rad+.55&&p.y<q.rad*1.5){hurt('Watch out!');if(q.home){burst(q.x,1,q.z,[0xffffff,r.B.col],26,9);drop(q.m);return false;}}
 if(q.t>q.d){burst(q.x,1,q.z,[0xffffff,r.B.col],16,7);drop(q.m);return false;}return true;});}
function rageGo(r){const R=RAGE[r.k];pop(R[0]+'!','#ff8fa0');toast(R[1],1900);SFX.angry(r.k);R[2](r);}
// ----- called on every frame of a fight -----
function stepFight(r,dt,t){if(r.dzW&&!orbC&&!r.beams.length&&r.stun<=0&&r.shield<=0&&P.g&&(!r.want))dizzyOn(r);
 if(r.dz){const z=r.dz;z.t-=dt;z.g.rotation.y+=dt*2.4;bossM.rotation.z=Math.sin(t*3)*.16;bossM.position.y+=(-1.6-bossM.position.y)*Math.min(1,dt*5);bossM.userData.eyes.forEach(e=>e.scale.y=.15);if(z.t<=0){if(!z.done&&z.m>0)smash(r,z.m/z.need);dizzyOff(r);}}
 if(r.form&&r.fg){r.fg.rotation.y+=dt*.8;const s=(bossM.userData.sc||1)*1.13;bossM.scale.setScalar(bossM.scale.x+(s-bossM.scale.x)*Math.min(1,dt*3));}
 stepRg(r,dt,t);drawFb(r);}
function cleanFight(r){clearRg(r);dizzyOff(r);endFin(r);formOff(r);r.dzW=false;drawFb(null);bossM.rotation.z=0;}
// ----- TEAM COMBO -----
// teacher side: looks for right answers from different students at almost the same time
function teamTick(b,ids){if(ids.length<2)return;const now=Date.now(),need=Math.min(3,ids.length);if(now-(b.tT||0)<FT.rest*1000)return;const L=ids.map(i=>hostPlayers[i]).filter(p=>p.brT&&now-p.brT<FT.team*1000);if(L.length<need)return;const g=L.reduce((s,p)=>s+(BLASTERS.find(q=>q[0]===String(p.gear||'').split('.')[1])||BLASTERS[0])[3],0)/L.length;b.gone+=Math.max(need,Math.round(L.length*1.4*g));b.tT=now;b.tc=(b.tc||0)+1;b.tn=L.slice(0,5).map(p=>p.name);L.forEach(p=>p.brT=0);toast('🤝 Team combo: '+b.tn.join(', '),2500);}
// student side: everybody sees the giant shot
function teamFx(names){const r=raid;if(!r||!r.on||r.sig||r.fin)return;const L=(Array.isArray(names)?names:[]).slice(0,5).map(n=>clean(n,14)).filter(Boolean);pop('TEAM COMBO!','#8dffb8');toast('🤝 '+L.join(' + ')+'!',2400);SFX.launch();const b=new THREE.Group(),s=starG();s.scale.setScalar(2.6);b.add(s,halo(0x8dffb8,13,.9));const a=meA(),x=BB.x+Math.cos(a)*15,z=BB.z+Math.sin(a)*15;b.position.set(x,14,z);world.add(b);r.team.push({b,t:0,x,z});}
function stepTeam(r,dt){r.team=r.team.filter(q=>{q.t+=dt*1.3;const k=Math.min(1,q.t);q.b.position.set(q.x+(BB.x-q.x)*k,14-7*k,q.z+(BB.z-q.z)*k);q.b.rotation.y+=dt*8;puff(q.b.position.x,q.b.position.y,q.b.position.z,pick([0x8dffb8,0xffe45c,0xffffff]),{g:0,life:.6,s:.5});if(k<1)return true;burst(BB.x,8,BB.z,PARTY,120,17);SFX.hit(r.k,true);shakeCam(.9);r.hit=.6;drop(q.b);return false;});}
