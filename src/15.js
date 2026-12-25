
/* ---------- 15F. FINAL POWERS (cutscene + quick question) AND SPECIAL TRAITS (v7) ---------- */
// n = name of the power, ch = seconds to charge, c = colour, k = shape of the attack
const SIGS=[
 {n:'SYSTEM CRASH',ch:34,c:0xff4f8a,k:'box'},{n:'VOLCANO ERUPTION',ch:32,c:0xff6a1a,k:'rock'},{n:'ABSOLUTE ZERO',ch:31,c:0x8fe4ff,k:'ice'},{n:'INK STORM',ch:30,c:0x8b45e8,k:'ink'},{n:'VOID INFERNO',ch:28,c:0xff4fd8,k:'fire'},
 {n:'THUNDER JUDGEMENT',ch:28,c:0xffe45c,k:'bolt'},{n:'DEADLY COCOON',ch:27,c:0x9dff3a,k:'web'},{n:'TIME STOP',ch:26,c:0xffc24a,k:'gear'},{n:'CURSE OF THE SANDS',ch:25,c:0x2fffe0,k:'eye'},{n:'BIG BANG',ch:24,c:0x7df9ff,k:'star'}];
// every boss breaks the rules in its own way
const TRAITS=[{e:'🙂',n:'No tricks'},{e:'😡',n:'Gets faster over time',rage:1},{e:'🧊',n:'Slippery ice floor',ice:1},{e:'🦑',n:'Ink covers your screen',ink:1},{e:'🔥',n:'Super fast at half health',half:1},
 {e:'🌀',n:'Answers fly in a circle',orbit:.17},{e:'🕸️',n:'Wrong answer = sticky web',webby:1},{e:'⏳',n:'Questions run out of time',expire:15},{e:'🔀',n:'Answers swap places',swap:6},{e:'💀',n:'Tricks from every boss',orbit:.12,expire:17,rage:1,two:1}];
const SECS=[9,7,5.5]; // seconds to answer the final power: Normal, Hard, Nightmare (plus reading time)
function sigShape(k,c){const g=new THREE.Group(),m=M(c,{glow:.9}),d=M(0x1a1430,{glow:.2});
 if(k==='box')for(let i=0;i<7;i++)mesh(rbox(1.5,1.5,1.5,.2),i%2?m:d,Math.sin(i*2)*1.1,Math.cos(i*3)*1.1,Math.sin(i*5)*1.1,g,false).rotation.set(i,i*2,0);
 else if(k==='rock'){mesh(G('ico',()=>new THREE.IcosahedronGeometry(1.4,0)),0x4a2f35,0,0,0,g,false).scale.setScalar(1.35);mesh(G('ico',()=>new THREE.IcosahedronGeometry(1.4,0)),m,0,0,0,g,false).rotation.set(1,1,0);g.children[1].scale.setScalar(1.35);}
 else if(k==='ice')for(let i=0;i<9;i++){const o=mesh(cone(.45,3,6),m,0,0,0,g,false);o.rotation.set(i*1.3,0,i*2.1);}
 else if(k==='ink'){for(let i=0;i<8;i++)mesh(sph(.9+(i%3)*.3,14),i%2?m:0x24103f,Math.cos(i*2.2),Math.sin(i*1.7),Math.sin(i*2.9),g,false);}
 else if(k==='bolt')for(let i=0;i<6;i++){const o=mesh(zapGeo(),m,0,0,0,g,false);o.rotation.z=i/6*TAU;}
 else if(k==='web'){for(let i=0;i<4;i++){const o=mesh(tor(1.8,.13),m,0,0,0,g,false);o.rotation.set(i,i*1.4,0);}mesh(sph(1.1,14),d,0,0,0,g,false);}
 else if(k==='gear')for(let i=0;i<3;i++){const o=gear(1.7,m,0,0,0,g,10);o.rotation.set(i*1.05,i*1.05,0);}
 else if(k==='eye'){mesh(sph(1.6,22),0xffc21a,0,0,0,g,false);mesh(sph(1.1,18),m,0,0,.8,g,false);mesh(sph(.5,12),0x17162a,0,0,1.6,g,false);}
 else if(k==='star'){mesh(sph(1.3,20),0xffffff,0,0,0,g,false);for(let i=0;i<3;i++){const o=mesh(tor(2+i*.35,.12),m,0,0,0,g,false);o.rotation.set(i*.9,i*.7,0);}}
 else{for(let i=0;i<7;i++){const o=mesh(cone(.7,2.6,8),i%2?m:0xff8a1f,0,0,0,g,false);o.rotation.set(i*1.1,0,i*1.9);}mesh(sph(1.1,14),m,0,0,0,g,false);}
 const h=halo(c,9,.8);g.add(h);return g;}
function clearHaz(r){clearRg(r);r.rings.forEach(q=>world.remove(q.m));r.mets.forEach(q=>{world.remove(q.w);world.remove(q.k);});r.pools.forEach(q=>world.remove(q.m));r.zaps.forEach(q=>world.remove(q.w));r.webs.forEach(q=>world.remove(q.g));[r.sweeps,r.slams,r.mins].forEach(L=>L.forEach(q=>drop(q.g)));['rings','mets','pools','sweeps','slams','mins','zaps','webs','later'].forEach(k=>r[k]=[]);r.pull=0;r.slow=false;}
function startSig(){const r=raid;if(!r||!r.on||r.sig)return;if(r.fin)endFin(r);dizzyOff(r);closeModal();clearOrbs();hideQ();clearHaz(r);const Z=SIGS[r.k],a=Math.atan2(me.position.z-BB.z,me.position.x-BB.x);
 me.position.set(BB.x+Math.cos(a)*16,0,BB.z+Math.sin(a)*16);P.vx=P.vy=P.vz=0;P.air=false;me.rotation.y=Math.atan2(BB.x-me.position.x,BB.z-me.position.z);
 const ball=sigShape(Z.k,Z.c);ball.scale.setScalar(.1);world.add(ball);r.sig={Z,a,ph:'intro',t:0,ball,left:r.B&&TRAITS[r.k].two?2:1};r.ch=0;C.snap=true;$('toast').classList.add('hide');document.body.classList.add('cut');
 $('sig').className='';$('sig').innerHTML=`<div class="bar1"></div><div class="ttl"><small>${r.B.n} uses</small><b style="color:#${Z.c.toString(16).padStart(6,'0')}">${Z.n}</b></div><div class="pan hide"></div><div class="bar2"></div>`;SFX.sig(r.k);shakeCam(.8);}
function askSig(){const r=raid,s=r.sig,q=newQ();s.q=q;s.first=true;s.ph='ask';s.t=0;s.max=calm()?0:SECS[r.lv]+Math.min(6,q.q.length/14)+(r.extra||0)+pow('time');r.extra=0;drawPots(); // longer questions get more reading time
 const p=$('sig').querySelector('.pan');p.classList.remove('hide');$('sig').querySelector('.ttl').classList.add('hide');p.innerHTML=`<div class="h">${s.left>1?'Answer 2 to block!':'Answer to block the attack!'}</div><div class="tm ${s.max?'':'hide'}"><i></i></div><div class="q">${esc(q.q).replace(' / ','<br><small>')}</small> <button class="spk" aria-label="Read aloud">🔊</button></div><div class="ob">${q.opts.map((o,i)=>`<button class="c${'abc'[i]}" data-i="${i}">${i+1}. ${esc(o.t).replace(' / ','<br>')}</button>`).join('')}</div>`;
 p.querySelector('.spk').onclick=()=>speak(q.q.split(' / ')[0],q.s);p.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>sigAnswer(+b.dataset.i));if(S.read)speak(q.q.split(' / ')[0],q.s);SND.pop();}
function sigAnswer(i){const r=raid,s=r&&r.sig;if(!s||s.ph!=='ask'||S.paused)return;const ok=i>=0&&s.q.opts[i].c;$('sig').querySelectorAll('[data-i]').forEach(b=>{b.disabled=true;if(s.q.opts[+b.dataset.i].c)b.classList.add('y');else if(+b.dataset.i===i)b.classList.add('x');});
 if(ok){noteRight(s.q,true);reward(s.q.s,true);rightHit(r,true);s.left--;if(s.left>0){s.ph='wait';s.t=0;return;}}else{r.str=0;noteMiss(s.q);answered(s.q.s,false);}s.ok=ok;s.ph='fly';s.t=ok?.35:-.9;s.from=s.ball.position.clone();$('sig').querySelector('.h').textContent=ok?'BLOCKED!':i<0?'Too slow! The answer is '+s.q.opts.find(o=>o.c).t:'The answer is '+s.q.opts.find(o=>o.c).t;}
function stepSig(dt,t){const r=raid,s=r.sig,z=r.B.size,b=s.ball,u=bossM.userData;s.t+=dt;b.rotation.y+=dt*3;b.rotation.x+=dt*2;const top=new THREE.Vector3(BB.x,14.5*z,BB.z),hand=new THREE.Vector3(BB.x+Math.cos(s.a)*7*z,8*z,BB.z+Math.sin(s.a)*7*z);
 bossM.rotation.y=lerpA(bossM.rotation.y,Math.atan2(me.position.x-BB.x,me.position.z-BB.z),.12);u.h.position.x=0;u.eyes.forEach(e=>e.scale.y=1.25);
 if(s.ph==='intro'){const k=Math.min(1,s.t/2.4);bossM.position.y=Math.sin(k*Math.PI*.5)*1.6;u.hands.forEach((h,i)=>h.position.y=4+k*8+Math.sin(t*22+i)*.15);b.position.copy(top);b.scale.setScalar(.1+k*1.25);
  for(let i=0;i<3;i++){const a=Math.random()*TAU,q=6+Math.random()*9,x=BB.x+Math.cos(a)*q,y=2+Math.random()*16,w=BB.z+Math.sin(a)*q;puff(x,y,w,pick([s.Z.c,0xffffff]),{vx:(top.x-x)*1.8,vy:(top.y-y)*1.8,vz:(top.z-w)*1.8,g:0,life:.5,s:.34});}
  if(Math.floor(s.t*4)!==Math.floor((s.t-dt)*4)){sweep(120+s.t*160,240+s.t*260,.22,'sawtooth',.05);shakeCam(.25);}if(s.t>2.6)askSig();}
 else if(s.ph==='ask'){b.position.lerp(hand,Math.min(1,dt*3));b.scale.setScalar(1.35+Math.sin(t*8)*.1);if(Math.random()<dt*20)puff(b.position.x,b.position.y,b.position.z,s.Z.c,{vx:(Math.random()-.5)*6,vy:3,vz:(Math.random()-.5)*6,g:3,life:.6,s:.3});
  if(s.max){const k=1-s.t/s.max,i=$('sig').querySelector('.tm i');if(i){i.style.width=Math.max(0,k*100)+'%';i.style.background=k<.35?'#ff3d5e':'#3ddc84';}if(k<.35&&Math.floor(s.t*3)!==Math.floor((s.t-dt)*3))SND.pop();if(k<=0)sigAnswer(-1);}}
 else if(s.ph==='wait'){if(s.t>.9)askSig();}
 else if(s.ph==='fly'){if(s.t<0)return;if(!s.ln){s.ln=1;SFX.launch();}const k=Math.min(1,s.t/.55),y=new THREE.Vector3(me.position.x-Math.cos(s.a)*(s.ok?2.6:0),1.6,me.position.z-Math.sin(s.a)*(s.ok?2.6:0));$('sig').querySelector('.pan').classList.toggle('low',true);b.position.lerpVectors(s.from,y,k*k);
  if(s.ok&&!s.dome){s.dome=new THREE.Mesh(G('dome',()=>new THREE.SphereGeometry(2.6,24,16)),glowM(0x5fe0ff,.5));s.dome.position.set(me.position.x,1.4,me.position.z);world.add(s.dome);}
  if(k>=1){shakeCam(1);if(s.ok){SFX.block();burst(y.x,2,y.z,[0x5fe0ff,0xffffff,s.Z.c],70,13);s.ph='back';s.t=0;s.from=y;}else{burst(y.x,1.4,y.z,[s.Z.c,0xffffff],110,15);flash();s.ph='end';s.t=0;drop(b);r.fail++;if(r.bubble)r.bubble=false;else r.hearts-=r.lv===2?2:1;P.vy=7;P.air=true;SFX.blow(s.Z.k);SFX.ouch();if(r.hearts<=0){r.hearts=r.mh;r.stun=2.5;}after(r);toast('You took a small blow! Get ready for the next one.',2000);drawBoss();}}}
 else if(s.ph==='back'){const k=Math.min(1,s.t/.5);b.position.lerpVectors(s.from,new THREE.Vector3(BB.x,7*z,BB.z),k);if(k>=1){drop(b);if(s.dome)world.remove(s.dome);s.ph='end';s.t=0;const n=Math.max(2,Math.round(3*r.gun[3]));land({b:new THREE.Group(),n,big:true,c:s.Z.c});if(raid&&raid.on)toast('Perfect block! The power hit the boss: -'+n,2000);}}
 else if(s.ph==='end'&&s.t>.9)endSig();}
function after(r){if(TRAITS[r.k].ink||r.k===9)ink(5);}
function ink(sec){SFX.ink();const d=$('ink');d.classList.remove('hide');d.innerHTML=Array.from({length:7},()=>`<i style="left:${Math.random()*88}%;top:${18+Math.random()*60}%;width:${90+Math.random()*130}px;height:${80+Math.random()*110}px"></i>`).join('');clearTimeout(ink.t);ink.t=setTimeout(()=>d.classList.add('hide'),sec*1000);}
function endSig(){const r=raid;$('sig').className='hide';$('sig').innerHTML='';document.body.classList.remove('cut');if(r&&r.sig){if(r.sig.ball)drop(r.sig.ball);if(r.sig.dome)world.remove(r.sig.dome);r.sig=null;r.at=3;r.qt=.9;r.inv=Math.max(r.inv,1.5);C.snap=true;drawPots();}}
// special traits: called on every frame of a fight
function stepTrait(r,dt){const T=TRAITS[r.k];if(T.ink&&!calm()){r.inkT=(r.inkT===undefined?14:r.inkT)-dt;if(r.inkT<=0){r.inkT=18;ink(3.5);toast('Ink! Wait for it to clear.',1400);}}
 if(!orbC||calm())return;orbC.age=(orbC.age||0)+dt;
 if(T.orbit){const w=T.orbit*(r.lv?1.3:1)*dt,c=Math.cos(w),s=Math.sin(w);orbs.forEach(o=>{const x=o.x-BB.x,z=o.z-BB.z;o.x=BB.x+x*c-z*s;o.z=BB.z+x*s+z*c;o.g.position.set(o.x,0,o.z);});}
 if(T.swap){if(orbC.age>T.swap&&!orbC.sw){const L=orbs.filter(o=>!o.gone);orbC.sw=1;orbC.age=0;if(L.length>1){const p=L.map(o=>[o.x,o.z]);L.forEach((o,i)=>o.to=p[(i+1)%L.length]);SND.jump2();}}if(orbC.sw&&orbC.age>1)orbC.sw=0;orbs.forEach(o=>{if(!o.to)return;const k=Math.min(1,dt*5);o.x+=(o.to[0]-o.x)*k;o.z+=(o.to[1]-o.z)*k;o.g.position.set(o.x,Math.min(3,Math.hypot(o.to[0]-o.x,o.to[1]-o.z)*.3),o.z);if(Math.hypot(o.to[0]-o.x,o.to[1]-o.z)<.1)o.to=null;});}
 if(T.expire){const mx=T.expire*(r.lv?.8:1),k=1-orbC.age/mx;let b=$('banT');if(!b){b=document.createElement('div');b.id='banT';b.innerHTML='<i></i>';$('ban').appendChild(b);}b.firstChild.style.width=Math.max(0,k*100)+'%';if(k<=0){clearOrbs();hideQ();r.qt=.7;S.combo=0;hud();toast('Time is up! New question.',1300);SND.no();}}}
const rageOf=r=>{const T=TRAITS[r.k];let f=1;if(calm())return f;if(T.rage)f*=Math.max(.65,1-r.t/260);if(T.half&&r.hp<=r.max/2)f*=.72;return f*Math.max(.72,1-.035*((r.n1||1)-1));};
// class raid: more students = a much stronger boss. Strong blasters also make the boss tougher.
function classHp(k,lv,L){const n=Math.max(1,L.length),gun=L.reduce((t,p)=>t+(BLASTERS.find(b=>b[0]===String(p.gear||'').split('.')[1])||BLASTERS[0])[3],0)/n||1;
 // 1 student = same as solo. After that, every extra student raises the health AND everyone's share of the work
 return Math.round(BOSSES[k].hits*n*(n===1?1:Math.min(1.2,.8+.025*n))*LEVELS[lv].hp*Math.pow(gun,.6));}
