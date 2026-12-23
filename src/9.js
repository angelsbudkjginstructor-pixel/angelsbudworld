const MINI={bubbles:startBubbles,match:startMatch,tf:startTF,spell:startSpell,sort:startSort};

/* ---------- 12. EGGS + GARDEN ---------- */
function makeEgg(i){const E=EGGS[i],g=new THREE.Group();const e=mesh(sph(1.05,28),M(E.c,{glow:.12}),0,1.45,0,g);e.scale.y=1.3;for(let k=0;k<11;k++){const a=k*2.4,y=-.8+k*.16,r=Math.sqrt(Math.max(0,1-y*y));const s=mesh(sph(.2+(k%3)*.05,10),E.c2,Math.cos(a)*r*1.0,1.45+y*1.33,Math.sin(a)*r*1.0,g,false);s.scale.set(1,1.1,1);}return g;}
const nests=[],crewE=PLACES.eggs;
EGGS.forEach((E,i)=>{const x=crewE.x+[-6.5,-6.5,-6.5,-4,-4][i],z=crewE.z+[-7.4,0,7.4,-14,14][i],g=new THREE.Group();g.position.set(x,0,z);world.add(g);mesh(cyl(1.7,2.1,1,28),0xffffff,0,.5,0,g).receiveShadow=true;mesh(tor(1.35,.32),0xc98a4b,0,1.1,0,g).rotation.x=Math.PI/2;const e=makeEgg(i);e.position.y=.75;g.add(e);const h=halo(E.c,6,.35);h.position.y=2.3;g.add(h);const l=label(E.n+' / '+E.cost+' coins',['#23803a','#0b74cc','#5b34c9','#c2267a','#b45309'][i],4.6);l.position.y=5.2;g.add(l);nests.push({e,g,x,z});walls.push({x,z,r:2.1,y:4});
 inter.push({x:x+2.6,z,r:2.6,label:()=>cine||orbC?null:'Hatch '+E.n+' (🪙 '+E.cost+')',fn:()=>{if(S.coins<E.cost){toast('You need '+(E.cost-S.coins)+' more coins');SND.no();return;}
  toast('Touch the right orb to hatch! First try = lucky egg',2600);askOrbs(me.position.x,i<3?crewE.z+(i-1)*3:z,10,f=>hatch(i,f),null,0,false,i<3?0:i===3?Math.PI/2:-Math.PI/2);orbC.egg=true;}});});
let cine=null;
function giveFx(k){const had=S.pets[k]||0;if(had>=5){addCoins(60);return 'Already max level. +60 coins';}S.pets[k]=had+1;if(!had&&S.eq.length<3)S.eq.push(k);syncPets();save();return had?'Level up! Now level '+(had+1):'New pet!';}
function roll(w){let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i;}return 0;}
function hatch(i,lucky){const E=EGGS[i];if(S.coins<E.cost)return;S.coins-=E.cost;hud();const k=E.pets[roll(lucky?LUCKY:ODDS)];const note=giveFx(k);cine={t:0,i,k,lucky,note};me.visible=false;petG.forEach(p=>p.visible=false);}
function stepCine(dt,t){const n=nests[cine.i],E=EGGS[cine.i],o=cine.t;cine.t+=dt;const c=cine.t;
 if(c<1.7){n.e.rotation.z=Math.sin(c*34)*.16*c/1.7;n.e.rotation.x=Math.cos(c*29)*.09*c;n.e.scale.setScalar(1+c*.1);if(Math.floor(c*5)!==Math.floor(o*5)){SND.shake();burst(n.x,2.4,n.z,[E.c,E.c2],5,4);}}
 else if(o<1.7){n.e.visible=false;burst(n.x,2.6,n.z,[E.c,E.c2,0xffffff],80,12);SND.win();cine.pet=makePet(cine.k);cine.pet.position.set(n.x,1.4,n.z);world.add(cine.pet);cine.h=halo(PETS[cine.k].glow||E.c,11,.8);cine.h.position.set(n.x,2.6,n.z);world.add(cine.h);if(PETS[cine.k].r>1)shakeCam(.5);}
 if(cine.pet){const q=Math.min(1,(c-1.7)*3);cine.pet.scale.setScalar(2.1*q);cine.pet.rotation.y=Math.PI/2+(1-q)*9+Math.sin(t*2)*.25;animPet(cine.pet,t,false);}
 if(c>3.6){const k=cine.k,p=PETS[k],note=cine.note,l=cine.lucky;drop(cine.pet);drop(cine.h);n.e.visible=true;n.e.rotation.set(0,0,0);n.e.scale.setScalar(1);cine=null;me.visible=true;petG.forEach(p=>p.visible=true);C.snap=true;hideQ();qAdd('hatch',1);
  openModal('You hatched a pet!','#6d3fd1');$('mBody').innerHTML=`<div style="text-align:center"><img alt="" src="${picture('pet',k)}" style="width:200px"><div class="q">${p.n}</div><div class="r${p.r}" style="font-size:22px;font-weight:600">${RARITY[p.r]}</div><p>${note}${l?' (lucky egg)':''}<br>This pet gives +${Math.round(p.b*100)}% coins.</p><small>Chances: ${RARITY.map((r,i)=>r+' '+(l?LUCKY:ODDS)[i]+'%').join(', ')}</small></div><button class="big green" id="ok">Great!</button>`;$('ok').onclick=closeModal;freePics();}}
// garden
const plotG=[];const GP=PLACES.garden;
for(let i=0;i<6;i++){const x=GP.x+(i%3-1)*5.2,z=GP.z+(i<3?-3:3),g=new THREE.Group();g.position.set(x,0,z);world.add(g);const s=mesh(rbox(3.6,.5,3.6,.2),0xb07a48,0,.08,0,g);s.receiveShadow=true;const s2=mesh(rbox(3,.3,3,.12),0x6e4527,0,.24,0,g);s2.receiveShadow=true;plotG.push({g,x,z,st:-1,p:null});
 inter.push({x,z,r:2.9,label:()=>{if(orbC)return null;const p=S.plots[i];if(!p)return 'Plant a seed';return ready(p)?'Harvest '+SEEDS[p.s].n:'Water it (answer to grow faster)';},fn:()=>{const p=S.plots[i];if(!p)openSeeds(i);else if(ready(p))harvest(i);else{toast('Bring water! Touch the right orb',2000);askOrbs(x,z,9.5,()=>{const q=S.plots[i];if(!q)return;q.end-=q.dur*400;q.w=(q.w||0)+1;save();drawPlots();burst(x,2,z,[0x5fd0ff,0xffffff],50,8);toast(ready(q)?'Ready to harvest!':'It grew! Water again or wait.');},null,0,false,Math.PI/2);}}});}
const now=()=>Date.now(),ready=p=>now()>=p.end&&p.w>0, // a plant must be watered (one right answer) before harvest
 prog=p=>clamp(1-(p.end-now())/(p.dur*1000),0,1);
{const g=new THREE.Group(),[x,z]=at('garden',9,-11.5);g.position.set(x,0,z);g.rotation.y=-.6;world.add(g);mesh(cyl(1.5,2.3,7,8),0xfff1d6,0,3.5,0,g);mesh(cone(1.95,2,8),0xe5294b,0,8,0,g);const f=new THREE.Group();f.position.set(0,6.6,2);g.add(f);for(let i=0;i<4;i++){const b=new THREE.Group();b.rotation.z=i*Math.PI/2;mesh(rbox(1.1,4,.14,.05),0xffffff,.35,2.2,0,b);f.add(b);}mesh(sph(.4,12),0xe5294b,0,0,.1,f);walls.push({x,z,r:2.4,y:8});ticks.push(dt=>f.rotation.z+=dt*.8);}
function buildPlant(s,st,m){const q=SEEDS[s],g=new THREE.Group(),big=[.3,.55,.8,1][st],G1=0x3fae4b,col=m===1?0xffd23f:q.c,fr=M(col,{glow:m?.55:q.k==='glow'?.5:.12});
 if(st===0){[-1,1].forEach(a=>{const l=mesh(sph(.22,10),G1,a*.2,.62,0,g);l.scale.set(1.4,.45,.8);l.rotation.z=a*.5;});return g;}
 if(q.k==='tree'||q.k==='spike'){mesh(cyl(.2,.3,2.2*big,8),0x9c6644,0,.3+1.1*big,0,g);[[0,2.9,0,1.15],[.7,2.4,.3,.75],[-.7,2.5,-.2,.8]].forEach(a=>mesh(sph(1,16),G1,a[0]*big,a[1]*big,a[2]*big,g).scale.setScalar(a[3]*big));}
 else if(q.k==='flower'){mesh(cyl(.09,.12,2.6*big,8),G1,0,.3+1.3*big,0,g);[-1,1].forEach(a=>{const l=mesh(sph(.4,10),G1,a*.35,1.2*big,0,g);l.scale.set(1.2,.3,.6);l.rotation.z=a*.5;});}
 else for(let i=0;i<7;i++){const a=i/7*TAU,l=mesh(sph(.5,10),G1,Math.cos(a)*.6*big,.6*big+.2,Math.sin(a)*.6*big,g);l.scale.set(1.2*big,.7*big,1.2*big);}
 if(st===3){if(q.k==='flower'){for(let i=0;i<12;i++){const a=i/12*TAU,p=mesh(sph(.3,8),fr,Math.cos(a)*.75,3.1+Math.sin(a)*.75,.1,g);p.scale.set(1.35,.7,.35);p.rotation.z=a;}const c=mesh(sph(.52,14),0x6b3a1f,0,3.1,.12,g);c.scale.z=.4;}
  else{const N=q.k==='glow'?1:q.k==='spike'?4:7;for(let i=0;i<N;i++){const a=i/N*TAU,R=q.k==='glow'?0:q.k==='bush'?.95:1.15,y=q.k==='bush'?.75:q.k==='glow'?1.15:2.1+(i%2)*.7,f=mesh(q.k==='spike'?G('spk',()=>new THREE.IcosahedronGeometry(.45,0)):sph(q.k==='glow'?.95:.27,16),fr,Math.cos(a)*R,y,Math.sin(a)*R,g);if(q.k==='bush')f.scale.y=1.3;if(q.k==='spike')f.scale.y=1.3;}}
  if(m||q.k==='glow'){const h=halo(m===2?0xff8ad8:col,5.5,.6);h.position.y=1.8;g.add(h);}}return g;}
function drawPlots(){S.plots.forEach((p,i)=>{const o=plotG[i],st=p?(ready(p)?3:Math.min(2,Math.floor(prog(p)*3))):-1,key=p?p.s*10+st+p.m*100:-1;if(o.st===key)return;o.st=key;if(o.p)drop(o.p);o.p=null;if(p){o.p=buildPlant(p.s,st,p.m);o.p.position.y=.3;o.pop=0;o.g.add(o.p);}});}
function openSeeds(i){openModal('Choose a seed','#23803a');$('mBody').innerHTML='<div class="q" style="font-size:19px">Water your plant at least once with a right answer. More water makes it grow faster! Some plants turn golden!</div><div class="grid" id="gd"></div>';
 SEEDS.forEach((s,k)=>{const d=document.createElement('div');d.className='it';d.innerHTML=`<div class="e">${s.e}</div><div>${s.n}</div><small>${s.t} seconds · sells for ${s.sell}</small><button>🪙 ${s.cost}</button>`;d.querySelector('button').onclick=()=>{if(S.plots[i])return;if(S.coins<s.cost){toast('You need '+(s.cost-S.coins)+' more coins');SND.no();return;}S.coins-=s.cost;const r=Math.random();S.plots[i]={s:k,dur:s.t,w:0,end:now()+s.t*1000,m:r<.03?2:r<.15?1:0};closeModal();drawPlots();SND.pop();burst(plotG[i].x,1,plotG[i].z,0x8a5a34,16,5);qAdd('plant',1);save();hud();};$('gd').appendChild(d);});}
function harvest(i){const p=S.plots[i];if(!p||!ready(p))return;const s=SEEDS[p.s],m=[1,2,5][p.m];S.plots[i]=null;drawPlots();addCoins(s.sell*m);pop('+'+s.sell*m+' 🪙','#ffe27a');if(p.m)toast((p.m===2?'RAINBOW ':'Golden ')+s.n+'! x'+m+' coins',2600);burst(plotG[i].x,2,plotG[i].z,p.m===2?PARTY:[s.c,0xffd23f],44,9);SND.coin();qAdd('harvest',1);}
let plotT=0;ticks.push((dt)=>{plotT-=dt;if(plotT<0){plotT=.5;drawPlots();}plotG.forEach(o=>{if(o.p){o.pop=Math.min(1,(o.pop||0)+dt*3);const q=o.pop;o.p.scale.setScalar(q<1?1.2*Math.sin(q*1.9):1.0+Math.sin(clock*2+o.x)*.02);}});});

/* ---------- 13. SKY TOWER (jump on the right answer to climb) ---------- */
const TT=PLACES.tower,tw={live:false,lvl:0,cp:null,pads:[],lands:[],hops:[],ans:[],top:null};
{ // the big crystal tower in the middle
 for(let i=0;i<7;i++){const c=mesh(cyl(3.1-i*.12,3.4-i*.12,7,8),i%2?0x7f8cff:0xb9c2ff,TT.x,3.5+i*7,TT.z,world);c.rotation.y=i*.4;mesh(tor(3.4-i*.12,.28),M(0xffc21a,{glow:.35}),TT.x,7+i*7,TT.z,world,false).rotation.x=Math.PI/2;}
 walls.push({x:TT.x,z:TT.z,r:3.7,y:60});
 const pos=(a,r,y)=>[TT.x+Math.cos(a)*r,y,TT.z+Math.sin(a)*r];
 const step=(a,r,y,R,col,o)=>{const [x,yy,z]=pos(a,r,y),g=new THREE.Group();g.position.set(x,yy,z);world.add(g);const m=mesh(cyl(R,R*.82,.7,28),col,0,-.35,0,g);m.receiveShadow=true;mesh(cyl(R*.93,R*.93,.08,28),o.ans!==undefined?col:0xffffff,0,.0,0,g,false).receiveShadow=true;const p=disc(x,yy+.04,z,R+.18,o);p.g=g;p.bx=x;p.by=yy+.04;p.bz=z;return p;};
 let a=Math.atan2(1,-1),y=1.1; // starts beside the bridge
 const pal=[0x1e9bff,0x1fc97a,0xffb300,0xff7a1a,0xff4f6d,0xa855f7,0x18c5d9,0xff4f8a];
 for(let L=0;L<CFG.towerLevels;L++){const c=pal[L%8];
  for(let i=0;i<3;i++){const o={};if(L%4===1&&i===1)o.move=1.6;if(L%4===2&&i===1)o.lift=1.1;if(L%4===3&&i===1)o.bounce=16;const p=step(a,15,y,o.bounce?1.6:1.75,o.bounce?0xff4f8a:c,o);tw.hops.push(p);if(o.bounce)mesh(cone(.8,.5,20),0xffc21a,0,.25,0,p.g);a+=.3;y+=o.bounce?2.2:.9;}
  a+=.05;const pad=step(a,15,y,3,0x39406b,{pad:L});pad.a=a;const n=label('Level '+(L+1),'#1b2350',3.4);n.position.y=5.4;pad.g.add(n);tw.pads.push(pad);a+=.4;y+=.7;
  const A=[];[-5.1,0,5.1].forEach((d,i)=>{const p=step(a,15+d,y,2,ABC3[i],{ans:i,L,on:false});p.g.visible=false;A.push(p);});tw.ans.push(A);a+=.42;y+=.8;
  const ld=step(a,15,y,3.2,c,{land:L,on:false});ld.g.visible=false;tw.lands.push(ld);a+=.34;y+=.9;}
 const top=step(a+.05,15,y,4.6,0xffc21a,{top:true});tw.top=top;const cup=new THREE.Group();mesh(cyl(1.1,.35,1.5,20),M(0xffc21a,{glow:.35}),0,2.4,0,cup);mesh(cyl(.25,.6,1,14),M(0xffc21a,{glow:.35}),0,1.2,0,cup);[-1,1].forEach(s=>mesh(tor(.45,.12),M(0xffc21a,{glow:.35}),s*1.2,2.5,0,cup));mesh(rbox(1.7,.6,1.7,.15),0x39406b,0,.45,0,cup);top.g.add(cup);const h=halo(0xffe27a,9,.6);h.position.y=2.5;top.g.add(h);ticks.push(dt=>cup.rotation.y+=dt);
 const l=label('Climb! / Jump on the right answer','#0c8599',5);l.position.set(TT.x-8,8.6,TT.z+8);world.add(l);}
function stepTower(dt,t){tw.hops.forEach((p,i)=>{if(!p.move&&!p.lift)return;const s=Math.sin(t*(calm()?.6:1.1)+i),nx=p.bx+(p.move?Math.cos(i)*s*p.move:0),nz=p.bz+(p.move?Math.sin(i)*s*p.move:0),ny=p.by+(p.lift?s*p.lift:0);p.dx=nx-p.x;p.dz=nz-p.z;p.dy=ny-p.y;p.x=nx;p.y=ny;p.z=nz;p.g.position.set(nx,ny-.04,nz);});
 tw.ans.forEach(A=>A.forEach(p=>{if(p.fall!==undefined){p.fall+=dt;if(p.fall>.3)p.on=false;p.g.position.y-=dt*(p.fall>.3?22*p.fall:0);p.g.rotation.z=Math.sin(p.fall*50)*.06;if(p.fall>1.6)p.g.visible=false;}}));}
function towerReset(){tw.ans.flat().concat(tw.lands).forEach(p=>{p.on=false;p.g.visible=false;p.done=false;p.fall=undefined;p.g.position.y=p.by-.04;p.g.rotation.z=0;if(p.lb){drop(p.lb);p.lb=null;}});tw.pads.forEach(p=>p.done=false);tw.lvl=0;tw.cp=null;tw.won=false;if(tw.live){tw.live=false;hideQ();}}
function towerLand(p){ // called when the player lands on a platform
 if(p.bounce&&p.g){P.vy=p.bounce;P.air=true;P.jumps=1;SND.jump2();p.g.scale.y=.6;setTimeout(()=>p.g.scale.y=1,150);return;}
 if(p.pad!==undefined){tw.cp=p;if(!p.done&&!(tw.live&&tw.lvl===p.pad)){tw.lvl=p.pad;tw.live=true;setQ2(newQ());tw.ans[p.pad].forEach((q,i)=>{q.on=true;q.fall=undefined;q.g.visible=true;q.g.rotation.z=0;q.g.position.y=q.by-.04;if(q.lb)drop(q.lb);q.lb=label(Qn.opts[i].t,ABC[i],4.9,'ABC'[i]);q.lb.position.y=2.9;q.g.add(q.lb);burst(q.x,q.y,q.z,ABC3[i],10,5);});SND.pop();if(p.pad===0)toast('Jump on the right answer!');}}
 else if(p.ans!==undefined&&tw.live&&p.L===tw.lvl&&p.fall===undefined&&!p.done){if(tryAns(p.ans)){p.done=true;tw.live=false;tw.pads[p.L].done=true;tw.ans[p.L].forEach(q=>{if(q!==p){q.on=false;q.g.visible=false;}});drop(p.lb);p.lb=null;const l=tw.lands[p.L];l.on=true;l.g.visible=true;burst(l.x,l.y+1,l.z,PARTY,50,9);S.best=Math.max(S.best,p.L+1);qAdd('tower',1);setTimeout(()=>{if(!tw.live&&!orbC&&!run)hideQ();},1100);}
  else{p.fall=0;shakeCam(.3);toast('Oops! Try another one.',1500);}}
 else if(p.land!==undefined)tw.cp=p;
 else if(p.top&&!tw.won){tw.won=true;addScore(60,true);SND.win();burst(p.x,p.y+3,p.z,PARTY,120,14);me.userData.happy=4;toast('You reached the top! +bonus coins. Flying home…',3400);
  setTimeout(()=>{if(S.mode==='menu'||run)return;const T=3.4,dx=0-me.position.x,dz=14-me.position.z;P.fly={vx:dx/T,vz:dz/T};P.vy=(0-me.position.y+.5*CFG.gravity*T*T)/T;P.air=true;SND.jump2();setTimeout(towerReset,1500);},2300);}}
