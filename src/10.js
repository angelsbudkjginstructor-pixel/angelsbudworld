
/* ---------- 14. BRAIN RUN (run through the gate with the right answer) ---------- */
let run=null;const LANE=4.1,GAP=84,runLen=CFG.runGates*GAP+70;
{ // the track: neon road, crystals and arches
 const L=runLen+260,rt=tex(256,256,(x,w,h)=>{x.fillStyle='#4a3bb5';x.fillRect(0,0,w,h);x.fillStyle='#5747cc';x.fillRect(0,0,w,h/2);x.fillStyle='#ffd23f';[85,171].forEach(a=>{x.fillRect(a-3,20,6,90);x.fillRect(a-3,148,6,90);});});rt.wrapT=THREE.RepeatWrapping;rt.repeat.set(1,L/14);
 const rd=new THREE.Mesh(new THREE.PlaneGeometry(LANE*3+1,L),new THREE.MeshToonMaterial({map:rt,gradientMap:ramp}));rd.rotation.x=-Math.PI/2;rd.position.set(0,0,-L/2+60);rd.receiveShadow=true;runG.add(rd);
 [-1,1].forEach(s=>{mesh(new THREE.BoxGeometry(.5,.9,L),M(0xff4f8a,{glow:.6}),s*(LANE*1.5+.8),.2,-L/2+60,runG,false);});
 const cr=[],hl=[];for(let i=0;i<150;i++){const s=i%2?1:-1,z=30-i*L/150,x=s*(11+Math.random()*26),h=2+Math.random()*7;cr.push([x,h*.5-3,z,[1+Math.random()*1.4,h,1+Math.random()*1.4],pick([0x30e0ff,0xa855f7,0xff4f8a,0xffc21a,0x1fc97a]),Math.random()*3]);}
 for(let i=0;i<46;i++){const s=i%2?1:-1;hl.push([s*(34+Math.random()*50),-16,40-i*L/46,[16+Math.random()*12,18+Math.random()*16,20],pick([0x3b2fa8,0x5a3fd6,0x7a45d8])]);}
 [[G('octa',()=>new THREE.OctahedronGeometry(1)),M(0xffffff,{glow:.12}),cr],[sph(1,18),M(0xffffff),hl]].forEach(q=>{const m=inst(q[0],q[1],q[2]);world.remove(m);runG.add(m);});
 for(let i=0;i<Math.floor(runLen/42);i++){const a=mesh(tor(9.5,.28,Math.PI),M([0x30e0ff,0xff4f8a,0xffc21a][i%3],{glow:.8}),0,0,-20-i*42,runG,false);a.scale.y=1.05;}}
function startRun(race){if(run||dun||area||S.paused)return;race=race&&race.bots?race:null; // race = class race (section 15J)
 rideOff();clearOrbs();towerReset();world.visible=false;runG.visible=true;S.zone='run';
 skyU.top.value.set(0x1a1160);skyU.mid.value.set(0xff7ac0);skyU.low.value.set(0x5a2fa8);skyU.star.value=1;scene.fog.color.copy(lin(0xc06ad0));scene.fog.near=60;scene.fog.far=230;
 const R=run={race,d:0,lane:1,x:0,y:0,vy:0,slow:0,i:0,ok:0,co:0,items:[],gates:[],end:0,wait:false,g:new THREE.Group(),cnt:3.2,go:false};runG.add(R.g);
 for(let n=0;n<CFG.runGates;n++){const q=newQ(),z=(n+1)*GAP,gs=[];q.opts.forEach((o,i)=>{const g=new THREE.Group();g.position.set((i-1)*LANE,0,-z);[-1,1].forEach(s=>mesh(rbox(.42,4.6,.5,.18),M(ABC3[i],{glow:.35}),s*1.72,2.3,0,g));mesh(rbox(3.9,.6,.6,.2),M(ABC3[i],{glow:.35}),0,4.7,0,g);const f=new THREE.Mesh(G('gp',()=>new THREE.PlaneGeometry(3.1,4.4)),glowM(ABC3[i],.32));f.position.y=2.3;g.add(f);const l=label(o.t,ABC[i],4,'ABC'[i]);l.position.y=6;g.add(l);R.g.add(g);gs.push(g);});R.gates.push({q,z,gs});
  const free=rnd(3)-1;[0,1,2].forEach(l=>{if(l===free||(calm()&&l!==(free+1)%3))return;const g=new THREE.Group();mesh(rbox(3.2,1,.8,.2),0xffffff,0,.55,0,g);for(let k=0;k<3;k++)mesh(rbox(.5,1.04,.84,.1),0xe5294b,(k-1)*1.05,.55,0,g);g.position.set((l-1)*LANE,0,-(z-52));R.g.add(g);R.items.push({k:'bar',l,z:z-52,g});});
  const cl=rnd(3)-1;for(let k=0;k<6;k++){const c=mesh(cyl(.5,.5,.16,18),M(0xffc21a,{glow:.45}),(cl-1)*LANE,1.1+Math.sin(k/5*Math.PI)*(n%2?1.6:0),-(z-38+k*2.6),R.g);c.rotation.x=Math.PI/2;R.items.push({k:'coin',l:cl,z:z-38+k*2.6,y:c.position.y,g:c});}}
 me.position.set(0,0,0);me.rotation.y=Math.PI;petG.forEach(p=>p.position.set(0,0,3));setQ2(R.gates[0].q);C.snap=true;$('act').classList.add('hide');mStep=0;}
function runKey(k){if(!run)return;if(k==='l')run.lane=Math.max(0,run.lane-1);if(k==='r')run.lane=Math.min(2,run.lane+1);if(k==='j'){if(run.wait){run.wait=false;run.pass=true;return;}if(run.y<=0&&run.go){run.vy=12.5;run.y=.01;SND.jump();}}}
function stepRun(dt,t){const R=run;if(R.end){R.end+=dt;}else if(!R.go){const o=Math.ceil(R.cnt);R.cnt-=dt;const n=Math.ceil(R.cnt);if(n!==o&&n>0&&n<4){pop(String(n));SND.pop();}if(R.cnt<=0){R.go=true;pop('GO!','#8dffb8');SND.jump2();toast(matchMedia('(pointer:coarse)').matches?'Swipe to change lane, tap to jump':'← → change lane, Space to jump',2600);}}
 let v=!R.go?0:R.race?raceSpeed(R):(calm()?10:14.5)*(R.slow>0?.4:1);if(R.race)stepRace(R,dt,t);R.slow-=dt;const G0=R.gates[R.i];
 if(calm()&&!R.race&&G0&&!R.pass&&G0.z-R.d<20){if(!R.wait){R.wait=true;}v=0;}if(R.end)v=8*Math.max(0,1-R.end);
 R.d+=v*dt;R.x+=((R.lane-1)*LANE-R.x)*Math.min(1,dt*11);if(R.y>0||R.vy>0){R.vy-=CFG.gravity*dt;R.y+=R.vy*dt;if(R.y<=0){R.y=0;R.vy=0;me.userData.sq=.6;}}
 me.position.set(R.x,R.y,-R.d);me.rotation.y=lerpA(me.rotation.y,Math.PI-((R.lane-1)*LANE-R.x)*.12,.3);animAvatar(me,t,dt,v,R.y>0,R.vy);
 R.items.forEach(o=>{if(o.k==='coin'&&!o.x)o.g.rotation.z+=dt*4;if(o.x||Math.abs(o.z-R.d)>1.1)return;if(o.k==='coin'){if(Math.abs((o.l-1)*LANE-R.x)<1.5&&Math.abs(R.y+1.1-o.y)<1.7){o.x=1;o.g.visible=false;R.co++;S.coins++;qAdd('coin',1);SND.coin();hud();burst(R.x,o.y,-R.d,0xffd23f,5,4);}}
  else if(Math.abs((o.l-1)*LANE-R.x)<1.9&&R.y<.95){o.x=1;R.slow=.9;SND.hurt();shakeCam(.5);flash();burst(R.x,1,-R.d,[0xffffff,0xe5294b],22,8);o.g.visible=false;}});
 if(G0&&R.d>=G0.z-.6){const i=clamp(Math.round(R.x/LANE)+1,0,2),good=tryAns(i);R.pass=false;R.i++;const nx=R.gates[R.i];
  if(good){R.ok++;raceGood(R);burst(R.x,2.5,-R.d-3,PARTY,60,12);G0.gs[i].visible=false;}else{R.slow=1.6;shakeCam(.5);drawBan(true);toast('The answer is '+Qn.opts[Qn.ci].t.split(' / ')[0],2200);}
  const last=!nx;setTimeout(()=>{if(run!==R)return;if(last){hideQ();}else setQ2(nx.q);},good?700:2000);if(last){R.end=.01;if(R.race)R.race.time=Math.max(.1,r2(R.race.t0));}}
 $('act').classList.toggle('hide',!R.wait);if(R.wait)$('act').innerHTML='<kbd>Space</kbd>Pick your lane, then GO!';
 if(R.end>1.9&&!R.fin){R.fin=true;if(R.race){raceEnd(R);return;}const st=R.ok>=CFG.runGates*.85?3:R.ok>=CFG.runGates*.5?2:1,b=st*15;endRun();addCoins(b);qAdd('run',1);SND.win();
  openModal('Brain Run finished','#c2410c');$('mBody').innerHTML=`<div class="q" style="font-size:54px;margin:0">${'⭐'.repeat(st)}</div><div class="q">${R.ok} of ${CFG.runGates} gates correct<br>🪙 ${R.co} coins on the road, +${b} bonus</div><div class="row" style="flex-wrap:nowrap"><button class="big green" id="ag">Run again</button><button class="big plain" id="ok">Back to town</button></div>`;$('ok').onclick=closeModal;$('ag').onclick=()=>{closeModal();startRun();};}}
function endRun(){if(!run)return;if(run.race){run.race.bots.forEach(b=>drop(b.g));$('rbar').classList.add('hide');document.body.classList.remove('race');}drop(run.g);run=null;world.visible=true;runG.visible=false;S.zone='hub';hideQ();$('act').classList.add('hide');skyU.top.value.set(0x2f8dff);skyU.mid.value.set(0xbfe6ff);skyU.low.value.set(0xeef8ff);skyU.star.value=0;scene.fog.color.copy(lin(0xbfe6ff));scene.fog.near=110;scene.fog.far=380;me.position.set(-7,.1,-13.5);P.vy=0;C.snap=true;}

function leaveAll(){if(run)endRun();endDun();endArea();endHome();rideOff();clearOrbs();towerReset();stopRaid();hideQ();P.fly=null;}
