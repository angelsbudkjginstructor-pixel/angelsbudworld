
/* ---------- 15B. LOST TEMPLE (adventure with 5 rooms, traps and treasure) ---------- */
let dun=null;const DX=600,dunG=new THREE.Group();scene.add(dunG);dunG.visible=false;
const dg={stones:[],doors:[],ham:[],lava:null,gate:null,chest:null,lid:null};
function skyMode(k){const m={day:[0x2f8dff,0xbfe6ff,0xeef8ff,0,0xbfe6ff,110,380],Jungle:[0x06262e,0x1f7a6a,0x0a3038,1,0x1c6a5e,26,130],Fire:[0x1d0820,0xc2452e,0x3a0d18,1,0x93321f,26,130],BFire:[0x2a0710,0xd4522a,0x4a1010,1,0x8a2f1c,50,190],BIce:[0x0b1f57,0x9fd4ff,0x2f63b0,1,0x86bdf0,50,190],BStorm:[0x0d0b2a,0x6a4fc0,0x1a1440,1,0x4a3a94,50,190],BVoid:[0x05020f,0x8a1f8f,0x14062a,1,0x4a1458,50,190],Ice:[0x0b1647,0x6aa8f0,0x16306b,1,0x5b93d8,26,130]}[k];skyU.top.value.set(m[0]);skyU.mid.value.set(m[1]);skyU.low.value.set(m[2]);skyU.star.value=m[3];scene.fog.color.copy(lin(m[4]));scene.fog.near=m[5];scene.fog.far=m[6];}
{ // build the temple once. It runs in a straight line, away from the camera
 const st=0x8f9bb8,st2=0x74809f,gd=M(0xffc21a,{glow:.35}),add=(g,m,x,y,z,c)=>mesh(g,m,DX+x,y,z,dunG,c);
 const floor=(z1,z2,hw)=>{const len=z1-z2,n=Math.round(len/4);for(let i=0;i<n;i++)for(let j=0;j<(hw>4?4:1);j++){const w=hw*2/(hw>4?4:1),b=add(rbox(w-.08,1,len/n-.08,.12),(i+j)%2?st:st2,hw>4?-hw+w*(j+.5):0,-.5,z1-(i+.5)*len/n,false);b.receiveShadow=true;}slab(DX,0,(z1+z2)/2,hw,len/2);};
 floor(8,-14,8);floor(-46,-108,8);floor(-108,-140,2.3);floor(-140,-172,8);
 dg.lavaM=new THREE.MeshBasicMaterial({color:0xffffff});const lv=new THREE.Mesh(new THREE.PlaneGeometry(90,230),dg.lavaM);lv.rotation.x=-Math.PI/2;lv.position.set(DX,-3.2,-80);dunG.add(lv);
 // side pillars and torches
 for(let i=0;i<19;i++){const z=6-i*10;[-1,1].forEach(s=>{add(rbox(2.2,15,2.2,.3),st2,s*11.4,3,z);add(rbox(2.8,1.2,2.8,.3),st,s*11.4,10.4,z);add(cyl(.16,.1,1.1,8),0x6b4226,s*9.9,4.6,z,false);const f=add(cone(.32,.9,8),M(0xffa31a,{glow:1}),s*9.9,5.5,z,false);const h=halo(0xff9a2a,5,.55);h.position.set(DX+s*9.9,5.5,z);dunG.add(h);dg['f'+i+s]=f;});if(i%2===0){add(rbox(25,1.3,1.8,.3),st,0,11.6,z,false);}}
 // room 1: stepping stones over lava
 for(let i=0;i<8;i++){const x=[0,-3,1.5,4,.5,-3,-1,1][i],z=-17.2-i*3.75,g=new THREE.Group();g.position.set(DX+x,0,z);dunG.add(g);mesh(cyl(1.75,1.45,.8,9),st,0,-.4,0,g).receiveShadow=true;mesh(tor(1.35,.1),gd,0,.02,0,g,false).rotation.x=Math.PI/2;const p=disc(DX+x,.04,z,1.9);p.g=g;p.bx=DX+x;p.mv=i%3===2?1.7:0;p.i=i;dg.stones.push(p);}
 // room 2: three answer doors
 [-10.2,-2.65,2.65,10.2].forEach((x,i)=>add(rbox(i%3?1.5:5,8,1.6,.25),st2,x,4,-72));add(rbox(17,2,1.7,.3),st,0,7.6,-72);
 for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(DX+(i-1)*5.3,0,-72);dunG.add(g);mesh(rbox(3.7,6.6,.6,.2),ABC3[i],0,3.3,0,g);mesh(rbox(2.7,2.2,.2,.1),0xffffff,0,2,.32,g,false);mesh(sph(.22,10),gd,1.1,3.4,.5,g);dg.doors.push({g,x:(i-1)*5.3,open:0});}
 // room 3 exit gate
 const gt=new THREE.Group();gt.position.set(DX,0,-108);dunG.add(gt);for(let i=0;i<9;i++)mesh(cyl(.2,.2,7,8),0x39406b,(i-4)*.75,3.5,0,gt);[1.5,4.5].forEach(y=>mesh(rbox(7,.35,.35,.1),gd,0,y,0,gt));dg.gate=gt;[-1,1].forEach(s=>add(rbox(9,8,1.6,.25),st2,s*7.9,4,-108));add(rbox(17,2,1.7,.3),st,0,7.8,-108);
 // room 4: swinging hammers
 for(let i=0;i<4;i++){const z=-114-i*7,g=new THREE.Group();g.position.set(DX,9,z);dunG.add(g);mesh(cyl(.14,.14,7,8),0x6b4226,0,-3.5,0,g);const h=mesh(cyl(1.15,1.15,2.6,18),0xe5294b,0,-7.3,0,g);h.rotation.z=Math.PI/2;[-1,1].forEach(s=>mesh(cyl(1.25,1.25,.35,18),gd,s*1.2,-7.3,0,g).rotation.z=Math.PI/2);add(rbox(22,.8,.8,.2),st,0,9.3,z,false);dg.ham.push({g,z,a:0});}
 // room 5: the treasure
 add(cyl(4.4,5,.5,32),0xffe9ad,0,.02,-164);const c=new THREE.Group();c.position.set(DX,.3,-164);dunG.add(c);mesh(rbox(4,1.9,2.6,.25),0x9c5a2a,0,.95,0,c);[-1.4,1.4].forEach(x=>mesh(rbox(.4,2,2.7,.1),gd,x,.95,0,c));mesh(rbox(.8,.9,.3,.1),gd,0,1.6,1.35,c);const l=new THREE.Group();l.position.set(0,1.9,-1.25);c.add(l);const cv=mesh(cyl(1.3,1.3,4,20),0xb36a34,0,0,1.25,l);cv.rotation.z=Math.PI/2;cv.scale.x=.75;[-1.4,1.4].forEach(x=>{const b=mesh(cyl(1.36,1.36,.4,20),gd,x,0,1.25,l);b.rotation.z=Math.PI/2;b.scale.x=.76;});dg.lid=l;const hh=halo(0xffe27a,16,.6);hh.position.set(DX,3,-165);dunG.add(hh);
 walls.push({x:DX,z:-164,r:2.6,y:4});for(let i=0;i<14;i++){const a=i/14*TAU;add(sph(.7+Math.random()*.5,12),gd,Math.cos(a)*(5.6+Math.random()),-.1,-165+Math.sin(a)*4,false);}}
// the outside of the temple on its island
{const Q=PLACES.temple,g=new THREE.Group(),a=Math.atan2(-Q.x,-Q.z);g.position.set(Q.x+3.5*-Math.sin(a),0,Q.z+3.5*-Math.cos(a));g.rotation.y=a;world.add(g);[[14,2.6],[10.8,2.6],[7.6,2.6],[4.6,2.4]].forEach((q,i)=>mesh(rbox(q[0],q[1],q[0]*.8,.3),i%2?0xe8c37a:0xd9ad5f,0,1.3+i*2.5,0,g).receiveShadow=true);mesh(rbox(4.4,5,1.2,.3),0x8d6a3a,0,2.5,5.6,g);const dr=new THREE.Mesh(new THREE.PlaneGeometry(3,3.9),glowM(0x5fe0ff,.9));dr.position.set(0,2,6.25);g.add(dr);mesh(G('octa',()=>new THREE.OctahedronGeometry(1)),M(0x5fe0ff,{glow:.7}),0,12.4,0,g).scale.set(1,1.5,1);[-1,1].forEach(s=>{mesh(cyl(.5,.7,3,10),0xd9ad5f,s*4,1.5,7.4,g);mesh(cone(.45,1,8),M(0xffa31a,{glow:.9}),s*4,3.5,7.4,g,false);});
 const l=label('Lost Temple / 5 rooms of adventure','#8a5a00',6);l.position.y=14.6;g.add(l);walls.push({x:g.position.x,z:g.position.z,r:7.2,y:10});ticks.push((dt,t)=>dr.material.opacity=.7+Math.sin(t*3)*.2);
 inter.push({x:Q.x+Math.sin(a)*5.6,z:Q.z+Math.cos(a)*5.6,r:4,label:()=>orbC?null:'Enter the Lost Temple',fn:()=>startDun()});}
function makeSlime(c){const g=new THREE.Group(),b=new THREE.Group();g.add(b);mesh(sph(.9,20),M(c,{glow:.15}),0,.7,0,b).scale.set(1,.85,1);[-1,1].forEach(s=>{mesh(sph(.2,10),0xffffff,s*.32,.95,.72,b,false);mesh(sph(.11,8),0x17162a,s*.32,.95,.88,b,false);});mesh(rbox(.5,.1,.1,.04),0x17162a,0,.6,.86,b,false);g.userData.b=b;return g;}
const RELICS=[['mask','🎭','Golden Mask'],['map','🗺️','Star Map'],['lamp','🪔','Magic Lamp'],['gem','💎','Blue Sapphire'],['compass','🧭','Old Compass'],['wau','🪁','Royal Wau Kite'],['shell','🐚','Rainbow Shell'],['vase','🏺','Ancient Vase']];
function startDun(){if(dun||run||S.paused)return;clearOrbs();towerReset();hideQ();world.visible=false;dunG.visible=true;const th=pick(['Jungle','Fire','Ice']);skyMode(th);dg.lavaM.color.copy(lin({Jungle:0x2fd18a,Fire:0xff5a1f,Ice:0x4fb8ff}[th]));
 dun={th,room:0,cp:[0,4],inv:0,slimes:[],zap:[],left:2,open:0,t:0,beams:[],lab:[]};S.zone='dungeon';dg.doors.forEach(d=>{d.open=0;d.g.position.y=0;});dg.gate.position.y=0;dg.lid.rotation.x=0;me.position.set(DX,.1,4);me.rotation.y=Math.PI;P.vx=P.vy=P.vz=0;C.yaw=0;C.snap=true;rideOff();petG.forEach(p=>p.position.copy(me.position));SND.win();toast('The '+th+' Temple! Room 1: jump across the stones',3400);}
function endDun(){if(!dun)return;dun.slimes.concat(dun.beams).forEach(o=>drop(o.g));dun.lab.forEach(drop);dun=null;clearOrbs();hideQ();dunG.visible=false;world.visible=true;skyMode('day');S.zone='hub';const p=SPOT.temple;me.position.set(p[0],.1,p[1]);P.vx=P.vy=P.vz=0;C.yaw=Math.atan2(-PLACES.temple.x,-PLACES.temple.z);C.snap=true;}
function dunKnock(vx,vz,m){const d=dun;if(d.inv>0)return;d.inv=1.1;P.vx=vx;P.vz=vz;P.vy=7;P.air=true;P.jumps=2;SND.hurt();shakeCam(.45);if(m)toast(m,1300);}
function dunMove(p){ // walls, doors and gates: called right after the player moves
 const d=dun;p.x=clamp(p.x,DX-7.6,DX+7.6);p.z=clamp(p.z,-171,7);const x=p.x-DX;
 if(d.room<3&&p.z<-70.9){const i=[0,1,2].find(k=>Math.abs(x-dg.doors[k].x)<1.75),D=i===undefined?null:dg.doors[i];
  if(D&&D.open>0){if(p.z<-74)enterRoom(3);}else{p.z=-70.9;if(D&&d.room===2&&Qn&&!Qn.dead.includes(i)){if(tryAns(i)){D.open=.01;SND.win();burst(p.x,3,-71,PARTY,50,9);toast('The door opens!',1500);}else dunKnock((Math.random()-.5)*6,15,'Wrong door! Try another one.');}}}
 if(d.room>=3&&p.z>-73.3)p.z=-73.3;
 if(d.room===3&&p.z<-106.8)p.z=-106.8;if(p.z<-106&&p.z>-110)p.x=clamp(p.x,DX-3,DX+3);
 if(p.y<-2.5){burst(p.x,-2,p.z,[0xffc21a,0xff5a1f],26,8);p.set(DX+d.cp[0],.4,d.cp[1]);P.vx=P.vy=P.vz=0;P.air=true;SND.hurt();C.snap=true;}}
function enterRoom(n){const d=dun;if(d.room>=n)return;d.room=n;
 if(n===2){d.cp=[0,-50];setQ2(newQ());Qn.opts.forEach((o,i)=>{const l=label(o.t,ABC[i],4.9,'ABC'[i]);l.position.set(DX+(i-1)*5.3,4.9,-70.4);dunG.add(l);d.lab.push(l);});toast('Room 2: walk through the right door',2800);SND.pop();}
 if(n===3){d.cp=[0,-78];d.lab.forEach(drop);d.lab=[];hideQ();for(let i=0;i<5;i++){const g=makeSlime([0x7dea5a,0xff8a3c,0xa855f7,0x1e9bff,0xff4f8a][i]);g.position.set(DX+(i-2)*2.6,0,-101-(i%2)*2);dunG.add(g);d.slimes.push({g,ph:i*.8});burst(g.position.x,1,g.position.z,0xffffff,10,5);}toast('Room 3: slimes! Touch the right orb to zap them',3200);d.ask=1.4;}
 if(n===4){d.cp=[0,-110.5];toast('Room 4: watch the hammers, then run!',2800);}
 if(n===5){d.cp=[0,-144];d.ask=.8;toast('Room 5: answer 2 questions to open the treasure!',3200);}}
function dunAsk(){const d=dun;if(d.room===3)askOrbs(DX,-88,6,()=>{const near=d.slimes.slice().sort((a,b)=>a.g.position.distanceTo(me.position)-b.g.position.distanceTo(me.position)).slice(0,2);near.forEach(s=>{const b=mesh(sph(.35,12),M(0x5fe0ff,{glow:.9}),me.position.x,2,me.position.z,dunG,false);b.add(halo(0x5fe0ff,3.4,.8));d.beams.push({g:b,s,t:0,x:b.position.x,z:b.position.z});});SND.laser();d.ask=1.6;},()=>dunKnock(0,0,'Not that orb!'),Math.random()*6,true);
 else askOrbs(DX,-150,5.6,()=>{d.left--;if(d.left>0){toast('One more!',1300);d.ask=1.2;}else openTreasure();},()=>dunKnock(0,0,'Try another orb!'),Math.random()*6,true);}
function openTreasure(){const d=dun;d.open=.01;SND.win();shakeCam(.6);toast('The treasure is opening…',2200);}
function stepDun(dt,t){const d=dun,p=me.position,slow=calm()?.55:1;d.t+=dt;d.inv-=dt;
 dg.stones.forEach(s=>{const x=s.bx+(s.mv?Math.sin(t*1.1*slow+s.i)*s.mv:0);s.dx=x-s.x;s.x=x;s.g.position.x=x;});
 if(Math.random()<dt*12)puff(DX+(Math.random()-.5)*24,-3,p.z-Math.random()*26,dg.lavaM.color.getHex()&&pick([0xffc21a,0xffffff]),{vy:4,g:1,life:1.4,s:.22});
 if(d.room<2&&p.z<-47&&!P.air)enterRoom(2);if(d.room===4&&p.z<-141&&!P.air)enterRoom(5);
 dg.doors.forEach(D=>{if(D.open>0&&D.open<1){D.open=Math.min(1,D.open+dt*1.4);D.g.position.y=D.open*6.4;}});
 if(d.ask>0){d.ask-=dt;if(d.ask<=0&&(d.room===5||d.slimes.length))dunAsk();}
 d.slimes.forEach(s=>{const g=s.g.position,dx=p.x-g.x,dz=p.z-g.z,L=Math.hypot(dx,dz)||1,h=Math.abs(Math.sin(t*4*slow+s.ph));if(h>.15&&!s.hit){g.x+=dx/L*dt*3.1*slow;g.z=clamp(g.z+dz/L*dt*3.1*slow,-105,-76);g.x+=Math.sin(s.ph*9+t)*dt*.8;}s.g.rotation.y=Math.atan2(dx,dz);const b=s.g.userData.b;b.position.y=h*1.1;b.scale.set(1.15-h*.2,.8+h*.3,1.15-h*.2);if(L<1.45&&p.y<1.7&&!s.hit)dunKnock(dx/L*13,dz/L*13);});
 d.beams=d.beams.filter(b=>{b.t+=dt*2.4;const k=Math.min(1,b.t),g=b.s.g.position;b.g.position.set(b.x+(g.x-b.x)*k,2+Math.sin(k*3.14)*2.5-k,b.z+(g.z-b.z)*k);b.s.hit=b.s.hit||k>.8;if(k<1)return true;drop(b.g);if(d.slimes.includes(b.s)){burst(g.x,1,g.z,[0x7dea5a,0xffffff,0x5fe0ff],30,9);drop(b.s.g);d.slimes=d.slimes.filter(s=>s!==b.s);SND.boom();S.coins+=5;hud();if(!d.slimes.length&&d.room===3){clearOrbs();setTimeout(()=>{if(dun===d)hideQ();},900);enterRoom(4);d.up=.01;SND.win();}}return false;});
 if(d.up&&d.up<1){d.up=Math.min(1,d.up+dt);dg.gate.position.y=d.up*7;}
 dg.ham.forEach((h,i)=>{h.a=Math.sin(t*1.75*slow+i*1.3)*1.05;h.g.rotation.z=h.a;const hx=Math.sin(h.a)*7.3,hy=9-Math.cos(h.a)*7.3;if(d.room===4&&Math.abs(p.z-h.z)<1.6&&Math.abs(p.x-DX-hx)<1.9&&Math.abs(p.y+1.4-hy)<2.1)dunKnock(Math.cos(h.a*1)*(Math.cos(t*1.75*slow+i*1.3)>0?17:-17),0,'Bonk!');});
 if(d.open){d.open+=dt;dg.lid.rotation.x=-Math.min(1.9,d.open*1.7);if(d.open>.6&&Math.random()<dt*30)puff(DX+(Math.random()-.5)*3,2.4,-164,pick([0xffc21a,0xffe27a,0xffffff]),{vx:(Math.random()-.5)*7,vz:3+Math.random()*4,vy:9,life:1.4,s:.32});if(d.open>2.8)winDun();}}
function winDun(){const miss=RELICS.filter(r=>!S.relics.includes(r[0])),r=miss.length?pick(miss):null,th=dun.th;endDun();const c=r?120:220;addCoins(c);if(r)S.relics.push(r[0]);S.temple++;addScore(50,true);qAdd('temple',1);save();SND.win();me.userData.happy=4;
 openModal('Temple treasure!','#8a5a00');$('mBody').innerHTML=`<div style="text-align:center"><div style="font-size:110px;line-height:1.15">${r?r[1]:'💰'}</div><div class="q">${r?'You found the '+r[2]+'!':'A mountain of coins!'}</div><p>+${c} coins${r?'<br>Treasures give +5% coins each. You have '+S.relics.length+' of '+RELICS.length+'.':''}</p></div><button class="big green" id="ok">Great!</button>`;$('ok').onclick=closeModal;}

/* ---------- 15C. RIDES, HIDDEN CHESTS, SURPRISE EVENTS ---------- */
const RIDES=[['none','Walk',0,1],['scooter','Scooter',120,1.35],['hover','Hoverboard',300,1.55],['cloud','Magic Cloud',600,1.65],['dragon','Baby Dragon',1200,1.8]];
function makeRide(id){const g=new THREE.Group();g.userData={w:[]};
 if(id==='scooter'){mesh(rbox(.7,.16,1.9,.07),0xff4f6d,0,.32,0,g);mesh(cyl(.07,.07,1.5,8),0xdfe5f5,0,1.05,.85,g).rotation.x=-.12;mesh(rbox(1,.13,.13,.05),0x2b2b45,0,1.8,.77,g);[-.75,.8].forEach(z=>{const w=mesh(cyl(.24,.24,.16,16),0x2b2b45,0,.22,z,g);w.rotation.z=Math.PI/2;});}
 if(id==='hover'){mesh(rbox(1,.18,2.3,.09),0x5b34c9,0,.5,0,g);mesh(rbox(.7,.06,1.8,.03),M(0x30e0ff,{glow:.8}),0,.38,0,g,false);const h=halo(0x30e0ff,3,.6);h.position.y=.2;g.add(h);}
 if(id==='cloud')[[0,0,0,.8],[.75,-.05,.2,.6],[-.75,-.05,.1,.6],[.1,-.05,.8,.62],[-.1,-.05,-.8,.62]].forEach(q=>mesh(sph(q[3],14),M(0xffffff,{glow:.25}),q[0],.55+q[1],q[2],g).scale.y=.6);
 if(id==='dragon'){const c=0x1fc97a;mesh(sph(.75,18),c,0,.95,0,g).scale.set(1,.85,1.5);mesh(sph(.5,16),0xfff3b8,0,.75,.1,g).scale.set(1,.85,1.6);const h=mesh(rbox(.85,.75,.95,.25),c,0,1.65,1.45,g);mesh(rbox(.6,.36,.5,.14),0x5fe8a8,0,1.5,1.95,g);[-1,1].forEach(s=>{mesh(sph(.14,10),0x17162a,s*.3,1.85,1.86,g,false);mesh(cone(.12,.4,8),0xffc21a,s*.26,2.15,1.2,g);const w=new THREE.Group();w.position.set(s*.6,1.2,0);const q=mesh(sph(.7,14),0xffb300,s*.75,.1,0,w);q.scale.set(1.35,.1,.85);g.add(w);w.userData.s=s;g.userData.w.push(w);});const tl=mesh(cone(.36,1.5,10),c,0,.95,-1.6,g);tl.rotation.x=-Math.PI/2+.2;}
 return g;}
function setRide(g,id){const u=g.userData;if(u.rid===id)return;if(u.ride)drop(u.ride);u.ride=null;u.rid=id;u.lift=0;if(id&&id!=='none'){u.ride=makeRide(id);g.add(u.ride);u.lift={scooter:.42,hover:.6,cloud:.85,dragon:1}[id]||0;}}
function animRide(g,t){const r=g.userData.ride;if(!r)return;if(g.userData.rid!=='scooter')r.position.y=Math.sin(t*3)*.08;r.userData.w.forEach(w=>w.rotation.z=w.userData.s*(.15+Math.sin(t*9)*.5));}
let riding=false;function rideOff(){riding=false;if(me)setRide(me,'none');}
function toggleRide(){if(!me||run||modalOpen||S.paused)return;if(riding){rideOff();return;}if(S.ride==='none'){toast('Buy a ride in the shop first!');return;}if(dun||raid||tw.cp){toast('No rides in here!');return;}riding=true;setRide(me,S.ride);SND.jump2();burst(me.position.x,.6,me.position.z,PARTY,20,6);}
const rideMul=()=>riding?RIDES.find(r=>r[0]===S.ride)[3]:1;
// chests: the same places every day, full again every morning
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const chests=CHESTS.map((q,i)=>{const Q=PLACES[q[0]],x=Q.x+q[1],z=Q.z+q[2],g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-q[1],-q[2]);world.add(g);mesh(rbox(1.5,.8,1.05,.12),0x9c5a2a,0,.45,0,g);const l=new THREE.Group();l.position.set(0,.85,-.5);g.add(l);const c=mesh(cyl(.52,.52,1.5,16),0xb36a34,0,0,.5,l);c.rotation.z=Math.PI/2;mesh(rbox(.3,.4,.16,.05),M(0xffc21a,{glow:.3}),0,.75,.56,g);const h=halo(0xffe27a,3,.45);h.position.y=1;g.add(h);walls.push({x,z,r:.7,y:1.4});
 const o={x,z,l,h,i};inter.push({x,z,r:2.6,label:()=>orbC||S.chest.got.includes(i)?null:'Open the hidden chest',fn:()=>{const a=Math.atan2(-q[2],-q[1]);askOrbs(x,z,7.5,()=>{if(S.chest.got.includes(i))return;S.chest.got.push(i);const n=40+rnd(5)*10;addCoins(n);burst(x,1.4,z,[0xffc21a,0xffe27a,0xffffff],60,10);SND.win();qAdd('chest',1);toast('Hidden chest '+S.chest.got.length+' of '+CHESTS.length+'! +'+n+' coins. New treasure tomorrow.',3200);},null,0,false,a);}});return o;});
ticks.push(dt=>{if(S.chest.d!==today())S.chest={d:today(),got:[]};chests.forEach(c=>{const o=S.chest.got.includes(c.i);c.l.rotation.x+=((o?-1.8:0)-c.l.rotation.x)*Math.min(1,dt*6);c.h.visible=!o;});});
// surprise events while students explore
let ev=null,evT=70;const drops=[];
const busy=()=>modalOpen||run||dun||raid||orbC||tw.cp||cine||P.fly||S.mode==='menu'||S.mode==='teacher';
function stepEvents(dt,t){const p=me.position;if(!ev){if(!busy())evT-=dt;if(evT<=0){evT=130;const k=pick(['rain','slime','moon']);ev={k,t:k==='slime'?35:22};SND.lvl();
   if(k==='rain')toast('Coin rain! Catch them all!',3000);if(k==='moon')toast('Moon jump party! Jump super high!',3000);
   if(k==='slime'){ev.g=makeSlime(0xffc21a);const h=halo(0xffe27a,5,.6);h.position.y=1;ev.g.add(h);const a=Math.random()*TAU;ev.g.position.set(p.x+Math.cos(a)*7,0,p.z+Math.sin(a)*7);if(!groundAt(ev.g.position.x,ev.g.position.z,1))ev.g.position.set(0,0,9);world.add(ev.g);toast('A golden slime! Catch it!',3000);}}}
 else{ev.t-=dt;if(ev.k==='rain'&&Math.random()<dt*2.6&&!busy()){const a=Math.random()*TAU,r=2+Math.random()*9,g=mesh(cyl(.45,.45,.14,16),M(0xffc21a,{glow:.4}),p.x+Math.cos(a)*r,p.y+14,p.z+Math.sin(a)*r,world);g.rotation.x=1.2;drops.push({g,l:9});}
  if(ev.k==='slime'){const g=ev.g.position,dx=g.x-p.x,dz=g.z-p.z,L=Math.hypot(dx,dz)||1,sp=L<9?(calm()?4.2:7.4):1.5,wob=Math.sin(t*1.7)*.9,a=Math.atan2(dz,dx)+wob,nx=g.x+Math.cos(a)*sp*dt,nz=g.z+Math.sin(a)*sp*dt;if(groundAt(nx+Math.cos(a),nz+Math.sin(a),1)){g.x=nx;g.z=nz;}else{const b=Math.atan2(-g.z,-g.x)+1;g.x+=Math.cos(b)*sp*dt*.7;g.z+=Math.sin(b)*sp*dt*.7;if(!groundAt(g.x,g.z,1))g.set(0,0,9);}
   ev.g.rotation.y=Math.atan2(dx,dz);const b=ev.g.userData.b,h=Math.abs(Math.sin(t*7));b.position.y=h*.9;b.scale.set(1.1-h*.2,.85+h*.3,1.1-h*.2);if(L<1.8&&p.y<2.2){addCoins(70);pop('+70 🪙','#ffe27a');burst(g.x,1,g.z,[0xffc21a,0xffffff],60,11);SND.win();ev.t=0;}}
  if(ev.t<=0){if(ev.g)drop(ev.g);ev=null;}}
 for(let i=drops.length-1;i>=0;i--){const d=drops[i],q=d.g.position,g=groundAt(q.x,q.z,q.y+.6);d.l-=dt;d.g.rotation.z+=dt*4;if(!g||q.y>g.y+.7)q.y-=dt*9;if(Math.hypot(q.x-p.x,q.z-p.z)<1.4&&Math.abs(q.y-p.y-.8)<1.9){S.coins+=3;hud();save();SND.coin();d.l=0;burst(q.x,q.y,q.z,0xffd23f,7,5);}if(d.l<=0||q.y<-15){world.remove(d.g);drops.splice(i,1);}}}
