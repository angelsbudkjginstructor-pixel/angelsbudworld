
/* ---------- 6. WORLD (islands, bridges, trees, buildings, coins) ---------- */
// "plats" = things you can stand on. "walls" = round things you bump into.
const plats=[],walls=[],inter=[],ticks=[];
const disc=(x,y,z,r,o)=>{const p=Object.assign({k:'d',x,y,z,r,on:true,dx:0,dy:0,dz:0},o);plats.push(p);return p;};
const slab=(x,y,z,hw,hd,yaw,o)=>{const p=Object.assign({k:'b',x,y,z,hw,hd,c:Math.cos(yaw||0),s:Math.sin(yaw||0),on:true,dx:0,dy:0,dz:0},o);plats.push(p);return p;};
function groundAt(x,z,y){let best=null;for(const p of plats){if(!p.on||p.y>y+.55||(best&&p.y<=best.y))continue;const dx=x-p.x,dz=z-p.z;
 if(p.k==='d'?dx*dx+dz*dz<p.r*p.r:Math.abs(dx*p.c-dz*p.s)<p.hw&&Math.abs(dx*p.s+dz*p.c)<p.hd)best=p;}return best;}
const swayU={value:0};
function grassMat(){const m=new THREE.MeshLambertMaterial({color:0xffffff});m.onBeforeCompile=s=>{s.uniforms.uT=swayU;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\n float ph=instanceMatrix[3][0]+instanceMatrix[3][2]*.7; transformed.x+=sin(uT*2.+ph)*.16*position.y; transformed.z+=cos(uT*1.6+ph)*.1*position.y;\n#endif');};return m;}
function inst(geo,mat,list,cast){const m=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((q,i)=>{D.position.set(q[0],q[1],q[2]);D.rotation.set(q[6]||0,q[5]||0,0);if(Array.isArray(q[3]))D.scale.set(q[3][0],q[3][1],q[3][2]);else D.scale.setScalar(q[3]);D.updateMatrix();m.setMatrixAt(i,D.matrix);if(q[4]!==undefined)m.setColorAt(i,lin(q[4]));});m.castShadow=!!cast;m.receiveShadow=!!cast;m.frustumCulled=false;world.add(m);return m;}
function island(k,top,top2,rock){const P=PLACES[k],r=P.r,seed=P.x*.13+P.z*.7,a=lin(top),b=lin(top2);
 const g=new THREE.RingGeometry(.01,r,64,12);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),n=clamp(.5+.5*Math.sin(x*.42+seed)*Math.cos(z*.37-seed)+.25*Math.sin(x*1.1+z*.9),0,1),q=a.clone().lerp(b,n);c.push(q.r,q.g,q.b);}
 g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const m=mesh(g,M(0xffffff,{vc:1}),P.x,0,P.z,world,false);m.receiveShadow=true;
 mesh(cyl(r,r*.985,1.3,64),top2,P.x,-.68,P.z,world,false);
 let k2=new THREE.CylinderGeometry(r*.97,r*.06,r*1.15,26,6,true);const kp=k2.attributes.position;
 for(let i=0;i<kp.count;i++){const y=kp.getY(i)/(r*1.15)+.5,x=kp.getX(i),z=kp.getZ(i),an=Math.atan2(z,x);const f=(y>.99?1:(.62+.38*y)*(1+.2*Math.sin(an*5+seed+y*4)+.13*Math.sin(an*11-y*9)));kp.setXYZ(i,x*f,kp.getY(i),z*f);}
 k2=k2.toNonIndexed();k2.computeVertexNormals();mesh(k2,rock,P.x,-1.2-r*.575,P.z,world,false);disc(P.x,0,P.z,r-.2);}
island('hub',0x7ddc5a,0x55c251,0x9a7a68);island('garden',0x9be15d,0x6fcb4e,0xa9805f);island('eggs',0xffb6d5,0xf48fbd,0x9b7bb8);island('tower',0x6ff0d0,0x37cbb6,0x5c78b5);island('temple',0xf0d28a,0xe2b968,0xa8763f);island('boss',0x7a78b8,0x5d5a9c,0x46407a);island('calm',0xbfe6c4,0x9fd6b6,0x8f86b0);
// bridges join the edge of the town to every island
function bridge(k,col){const P=PLACES[k],L=Math.hypot(P.x,P.z),dx=P.x/L,dz=P.z/L,a=26,b=L-P.r+1,len=b-a,m=(a+b)/2,yaw=Math.atan2(dx,dz);
 slab(dx*m,.02,dz*m,2.3,len/2+.5,yaw);const g=new THREE.Group();g.position.set(dx*m,0,dz*m);g.rotation.y=yaw;world.add(g);const n=Math.round(len/1.25),pl=[];
 for(let i=0;i<n;i++){const q=mesh(rbox(4.6,.32,1.08,.1),i%2?0xe0a868:0xcf9250,0,-.16,-len/2+(i+.5)*len/n,g,false);q.receiveShadow=true;}
 [-1,1].forEach(s=>{for(let i=0;i<=5;i++){mesh(cyl(.13,.16,1.5,8),0x8d5a34,s*2.25,.6,-len/2+i*len/5,g);mesh(sph(.2,10),M(col,{glow:.4}),s*2.25,1.45,-len/2+i*len/5,g,false);}mesh(rbox(.09,.09,len,.03),0xfff3d6,s*2.25,1.1,0,g,false);});
 // welcome arch with the name of the place
 const ar=new THREE.Group();ar.position.set(dx*24.6,0,dz*24.6);ar.rotation.y=yaw;world.add(ar);[-1,1].forEach(s=>mesh(cyl(.35,.42,5,14),col,s*3.1,2.5,0,ar));mesh(rbox(7.6,.8,.8,.3),col,0,5.2,0,ar);
 const l=label(P.name,'#'+col.toString(16).padStart(6,'0'),6.4);l.position.set(dx*24.6,7.1,dz*24.6);world.add(l);
 const pt=mesh(new THREE.PlaneGeometry(4,17),0xf6dfae,dx*17,.035,dz*17,world,false);pt.rotation.set(-Math.PI/2,0,yaw);pt.receiveShadow=true;}
bridge('garden',0x2f9e44);bridge('eggs',0xd6336c);bridge('tower',0x0c8599);bridge('boss',0x7048e8);bridge('temple',0xb87400);bridge('calm',0x3f7f86);
{const pz=mesh(cyl(10,10,.1,48),0xf6dfae,0,.02,0,world,false);pz.receiveShadow=true;mesh(new THREE.RingGeometry(8.6,9.2,48),0xe2b877,0,.09,0,world,false).rotation.x=-Math.PI/2;}
// fountain
mesh(cyl(3.1,3.4,.9,32),0xe8ecf8,0,.45,0,world);mesh(cyl(2.7,2.7,.2,32),M(0x39c6ff,{glow:.35}),0,.86,0,world,false);mesh(cyl(.35,.5,2.4,12),0xe8ecf8,0,1.6,0,world);mesh(cyl(1.3,.5,.45,24),0xe8ecf8,0,2.8,0,world);walls.push({x:0,z:0,r:3.5,y:3});
ticks.push((dt,t)=>{if(Math.random()<dt*34&&me&&Math.hypot(me.position.x,me.position.z)<45){const a=Math.random()*TAU;puff(0,3.2,0,pick([0x9be7ff,0xffffff,0x5fd0ff]),{vx:Math.cos(a)*2.2,vz:Math.sin(a)*2.2,vy:6,life:1,s:.22});}});
// trees, bushes, flowers, grass
const trunks=[],leaves=[],tufts=[],blooms=[];
function tree(x,z,s,cols){trunks.push([x,1.2*s,z,s]);walls.push({x,z,r:.55*s,y:3*s});[[0,3.1,0,1.55],[.85,2.6,.35,1.05],[-.75,2.75,-.4,1.1],[.1,4.1,-.1,1.05]].forEach(q=>leaves.push([x+q[0]*s,q[1]*s,z+q[2]*s,q[3]*s,pick(cols)]));}
const free=(x,z,k)=>{const P=PLACES[k],gx=x-P.x,gz=z-P.z;if(k==='eggs'&&Math.hypot(gx+4,Math.abs(gz)-14)<4.5)return false;if(CHESTS.some(q=>q[0]===k&&Math.hypot(gx-q[1],gz-q[2])<3.5))return false;if(k==='hub'){for(const q in PLACES){if(q==='hub')continue;const T=PLACES[q],L=Math.hypot(T.x,T.z),al=(x*T.x+z*T.z)/L,off=Math.abs(x*T.z-z*T.x)/L;if(al>0&&off<4)return false;}return [[-9.5,-19],[15,13],[-16,12],[0,15],[0,24],[9.5,-19],[-20,-9]].every((q,i)=>Math.hypot(x-q[0],z-q[1])>(i>3&&i<5?9:6));}
 const L=Math.hypot(P.x,P.z),al=-(gx*P.x+gz*P.z)/L,off=Math.abs(gx*P.z-gz*P.x)/L;return !(al>0&&off<4);};
function scatter(k,n,a,b,f){const P=PLACES[k];for(let i=0,t=0;i<n&&t<n*20;t++){const an=Math.random()*TAU,r=a+Math.sqrt(Math.random())*(b-a),x=P.x+Math.cos(an)*r,z=P.z+Math.sin(an)*r;if(!free(x,z,k))continue;f(x,z);i++;}}
const GR=[0x49b84c,0x5ccc55,0x3fa84a,0x74d65a],PK=[0xff8fc0,0xffa9d0,0xf76fae],TL=[0x23b8a6,0x3fd6c0,0x159a94];
scatter('hub',15,20,25,(x,z)=>tree(x,z,.9+Math.random()*.5,GR));scatter('garden',9,15.5,17.5,(x,z)=>tree(x,z,.8+Math.random()*.3,GR));scatter('eggs',11,14.5,17.5,(x,z)=>tree(x,z,.8+Math.random()*.5,PK));scatter('temple',9,14.5,18.5,(x,z)=>tree(x,z,.8+Math.random()*.4,[0x5fae3f,0x86c94b,0x3f9b4a]));scatter('tower',9,17,19.5,(x,z)=>tree(x,z,.8+Math.random()*.4,TL));scatter('calm',7,16.6,17.8,(x,z)=>tree(x,z,.7+Math.random()*.25,[0xc9b8ff,0xffc4dc,0xb5d8f7]));
[['hub',620,10.5,26],['garden',260,11,18.4],['tower',260,6,20],['calm',150,7,18]].forEach(q=>scatter(q[0],q[1],q[2],q[3],(x,z)=>tufts.push([x,0,z,[.8+Math.random()*.5,.6+Math.random()*.8,1],pick(q[0]==='tower'?[0x7ff5de,0x56e0c8]:[0xa5f07c,0x8be86a,0xbdf58f]),Math.random()*6])));
[['hub',110,10.5,26],['garden',50,12,18],['eggs',70,9,18],['calm',46,7,18]].forEach(q=>scatter(q[0],q[1],q[2],q[3],(x,z)=>{const c=pick([0xffffff,0xffd43b,0xff6b9d,0xb197fc,0x74c0fc]);for(let i=0;i<5;i++){const a=i/5*TAU;blooms.push([x+Math.cos(a)*.15,.36,z+Math.sin(a)*.15,.13,c]);}blooms.push([x,.4,z,.1,0xffc21a]);tufts.push([x,0,z,[.35,.65,.35],0x3fa84a,0]);}));
inst(cyl(.28,.42,2.4,9),M(0x9c6644),trunks,true);// leaves close to the camera become see-through, so trees never block the view
const leafM=M(0xffffff,{two:1});leafM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n float cd=length(vViewPosition); if(cd<13.&&fract(sin(dot(floor(gl_FragCoord.xy/2.),vec2(12.9,78.2)))*43758.5)>(cd-7.)/6.)discard;');};
inst(sph(1,13),leafM,leaves,true);inst(G('tuft',()=>{const g=new THREE.ConeGeometry(.13,.55,3);g.translate(0,.27,0);return g;}),grassMat(),tufts);inst(G("blm",()=>new THREE.SphereGeometry(1,5,3)),M(0xffffff,{a:.999}),blooms);
// clouds below and around, plus tiny far islands and balloons
{const cl=[];for(let i=0;i<46;i++){const a=Math.random()*TAU,r=60+Math.random()*230,x=Math.cos(a)*r,z=Math.sin(a)*r,y=-26-Math.random()*22,s=7+Math.random()*10;for(let j=0;j<4;j++)cl.push([x+(j-1.5)*s*.85,y+Math.random()*2,z+Math.random()*s*.6,[s*(.8+Math.random()*.4),s*.5,s*.8],pick([0xffffff,0xf3f8ff,0xe6f1ff])]);}
 for(let i=0;i<12;i++){const a=Math.random()*TAU,r=150+Math.random()*120,x=Math.cos(a)*r,z=Math.sin(a)*r,y=45+Math.random()*45;for(let j=0;j<4;j++)cl.push([x+(j-1.5)*8,y+Math.random()*2,z,[9,4.5,6],0xffffff]);}inst(sph(1,9),M(0xffffff,{glow:.18}),cl);}
const ball=[];[[48,16,38,0xff4f6d],[-50,24,46,0xffb300],[-112,30,-60,0x1e9bff],[118,26,-30,0xa855f7]].forEach((q,i)=>{const g=new THREE.Group();mesh(sph(5,24),q[3],0,0,0,g,false).scale.y=1.1;for(let k=0;k<4;k++){const s=mesh(tor(5.02,.32),0xffffff,0,0,0,g,false);s.rotation.y=k*Math.PI/4;s.scale.y=1.1;}mesh(rbox(1.9,1.4,1.9,.3),0xc98a4b,0,-8.2,0,g,false);[-1,1].forEach(a=>[-1,1].forEach(b=>mesh(cyl(.05,.05,3.4,5),0x7a5230,a*.8,-6.2,b*.8,g,false)));g.position.set(q[0],q[1],q[2]);world.add(g);ball.push([g,q[1],i]);});
ticks.push((dt,t)=>ball.forEach(b=>{b[0].position.y=b[1]+Math.sin(t*.5+b[2]*2)*2;b[0].rotation.y+=dt*.08;}));
// climbable toy blocks
function block(x,z,s,y,ch,col){const t=tex(128,128,c=>{c.fillStyle='#'+col.toString(16).padStart(6,'0');c.fillRect(0,0,128,128);c.fillStyle='#fff';rr(c,14,14,100,100,20);c.fill();c.fillStyle='#'+col.toString(16).padStart(6,'0');c.font='700 84px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(ch,64,70);});
 const m=new THREE.MeshToonMaterial({map:t,gradientMap:ramp}),o=mesh(new THREE.BoxGeometry(s,s,s),m,x,y+s/2,z,world);o.receiveShadow=true;o.rotation.y=(x*7%5)*.1;slab(x,y+s,z,s/2+.15,s/2+.15,o.rotation.y);walls.push({x,z,r:s*.56,y:y+s,y0:y});}
block(9,18,2.6,0,'A',0xe5294b);block(12.4,19.4,3.6,0,'B',0x0b74cc);block(16,17.4,5.2,0,'C',0xe08a00);block(-9,20,2.4,0,'1',0x0f9d58);block(-12.2,20.4,4.2,0,'2',0x8e3fd1);block(-15.4,18.4,6,0,'3',0xe5294b);
// shop
const at=(k,x,z)=>[PLACES[k].x+x,PLACES[k].z+z];
{const g=new THREE.Group();g.position.set(15,0,11);g.rotation.y=-2.2;world.add(g);mesh(rbox(6,3.6,4,.3),0xfff1d6,0,1.8,0,g);for(let i=0;i<7;i++)mesh(rbox(.95,.22,2.2,.1),i%2?0xffffff:0xe5294b,(i-3)*.9,3.5,2.6,g).rotation.x=.35;mesh(rbox(4.6,1,.9,.2),0xc98a4b,0,.6,2.6,g);mesh(rbox(6.6,.5,4.6,.2),0xe5294b,0,3.8,0,g);[-1.4,0,1.4].forEach((x,i)=>{const h=makeHat(['crown','wizard','ears'][i]);h.position.set(x,1.2,2.6);h.scale.setScalar(.8);g.add(h);});const l=label('Shop','#c01f3a',4.4);l.position.y=6;g.add(l);walls.push({x:15,z:11,r:3.6,y:5});}
inter.push({x:12.4,z:9.2,r:3.4,label:()=>'Open shop',fn:()=>openShop()});
// arcade
{const g=new THREE.Group();g.position.set(-16,0,11);g.rotation.y=2.2;world.add(g);mesh(rbox(6,4.4,3.6,.4),0x39318f,0,2.2,0,g);mesh(rbox(5,2.4,.3,.12),M(0x18c5d9,{glow:.45}),0,2.6,1.8,g,false);[0xff4f6d,0xffc21a,0x1fc97a].forEach((c,i)=>mesh(sph(.34,14),M(c,{glow:.5}),(i-1)*1.1,.85,1.95,g,false));mesh(rbox(6.5,.5,4.1,.2),M(0xff4f8a,{glow:.4}),0,4.6,0,g);const l=label('Arcade','#39318f',4.8);l.position.y=6.4;g.add(l);walls.push({x:-16,z:11,r:3.5,y:5});}
inter.push({x:-13.2,z:9,r:3.4,label:()=>'Play arcade games',fn:()=>openArcade()});
// Brain Run portal
const portal=new THREE.Group();{portal.position.set(-9.5,0,-19);portal.rotation.y=.46;world.add(portal);mesh(cyl(3,3.4,.5,32),0x39318f,0,.25,0,portal);mesh(tor(2.5,.4),M(0xff7a1a,{glow:.45}),0,3.2,0,portal);const s=[];for(let i=0;i<3;i++){const q=new THREE.Mesh(new THREE.RingGeometry(.3+i*.65,.8+i*.65,40,1,0,5),glowM([0xffc21a,0xff4f8a,0xa855f7][i],.75));q.position.set(0,3.2,0);portal.add(q);s.push(q);}ticks.push(dt=>s.forEach((q,i)=>q.rotation.z-=dt*(3-i*.7)));const l=label('Brain Run','#c2410c',5.6);l.position.y=7;portal.add(l);}
inter.push({x:-8.2,z:-16.4,r:3.6,label:()=>'Start Brain Run',fn:()=>startRun()});
// coins to collect
const coins=[];{const m=M(0xffc21a,{glow:.35});const add=(x,y,z)=>{const g=new THREE.Group();mesh(cyl(.52,.52,.14,22),m,0,0,0,g).rotation.x=Math.PI/2;mesh(cyl(.34,.34,.17,18),M(0xffe27a,{glow:.35}),0,0,0,g,false).rotation.x=Math.PI/2;g.position.set(x,y,z);world.add(g);coins.push({g,x,y,z,t:0});};
 ['garden','eggs','tower','boss','temple'].forEach(k=>{const P=PLACES[k],L=Math.hypot(P.x,P.z);[32,40,48].forEach(d=>add(P.x/L*d,1.1,P.z/L*d));});
 [[9,3.8,18],[12.4,4.8,19.4],[16,6.4,17.4],[-9,3.6,20],[-12.2,5.4,20.4],[-15.4,7.2,18.4]].forEach(q=>add(...q));for(let i=0;i<8;i++)add(Math.cos(i/8*TAU+.4)*12.5,1.1,Math.sin(i/8*TAU+.4)*12.5);
 [[9,9],[-9,9],[9,-9],[-10,-8]].forEach(q=>['garden','eggs'].forEach(k=>{const p=at(k,q[0],q[1]);add(p[0],1.1,p[1]);}));}

/* ---------- 7. SOUND (made by code, no sound files needed) ---------- */
let AC=null,master=null,volG=null;
function audio(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createDynamicsCompressor();volG=AC.createGain();master.connect(volG);volG.connect(AC.destination);setVol();}catch(e){}return AC;}
function tone(f,t,d,type,v,f2){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.1,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);}
const seq=(fs,d,type,v)=>{if(muted()||!audio())return;fs.forEach((f,i)=>tone(f,AC.currentTime+i*d,d*1.7,type,v));};
const sweep=(a,b,d,type,v)=>{if(muted()||!audio())return;tone(a,AC.currentTime,d,type,v,b);};
const SND={ok:()=>seq([523,659,784,1047].map(f=>f*Math.pow(1.06,Math.min(S.combo,8))),.07,'triangle',.16),no:()=>sweep(260,130,.28,'triangle',.14),coin:()=>seq([988,1319],.06,'square',.045),lvl:()=>seq([523,659,784,1047,1319],.1,'triangle',.16),pop:()=>sweep(400,800,.09,'sine',.12),
 jump:()=>sweep(300,620,.15,'sine',.1),jump2:()=>sweep(480,980,.16,'sine',.1),land:()=>sweep(170,80,.09,'sine',.12),laser:()=>sweep(1400,180,.35,'sawtooth',.07),boom:()=>sweep(150,38,.6,'triangle',.3),hurt:()=>sweep(420,110,.25,'square',.06),win:()=>seq([523,523,523,659,784,1047],.13,'triangle',.18),shake:()=>seq([330,350,330],.05,'triangle',.07)};
// background music: a small loop of notes, faster in the run and in boss fights
const SONG={hub:[104,[[60,64,67,71],[57,60,64,67],[65,69,72,76],[67,71,74,77]]],run:[138,[[62,65,69,72],[58,62,65,69],[65,69,72,76],[60,64,67,72]]],temple:[118,[[57,60,64,69],[55,59,62,67],[53,57,60,65],[52,56,59,64]]],boss:[146,[[57,60,64,67],[53,57,60,64],[55,59,62,65],[52,56,59,62]]]};
let mNext=0,mStep=0;const mf=n=>440*Math.pow(2,(n-69)/12);
setInterval(()=>{if(!AC||muted()||S.tSnd||!S.music||AC.state!=='running'||document.hidden||S.mode==='teacher'||S.paused)return;if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
 while(mNext<AC.currentTime+.4){const s=SONG[run?'run':dun||area?'temple':raid&&raid.on?'boss':calmZ?'calm':'hub'],ch=s[1][Math.floor(mStep/16)%4],k=mStep%16,b=60/(s[0]+(raid&&raid.on?raid.k*7+(raid.form?20:0):0))/4;
  if(k%4===0)tone(mf(ch[0]-24+(k===12?7:0)),mNext,b*3.4,'triangle',.075);if([0,3,6,8,11,14].includes(k))tone(mf(ch[(k*3+Math.floor(mStep/16))%4]+12),mNext,b*2.4,'sine',.036);if(s!==SONG.hub&&s!==SONG.calm&&k%4===2)tone(5200,mNext,.03,'square',.008);
  mStep++;mNext+=b;}},120);
function speak(text,subj){try{if(muted()||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/\+/g,' plus ').replace(/−/g,' minus ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/_+/g,' blank '));u.lang=subj==='bm'?'ms-MY':'en-US';u.rate=.85;speechSynthesis.speak(u);}catch(e){}}

/* ---------- 8. SCREEN + SCORE ---------- */
let toastT=0;function toast(m,ms){const t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.add('hide'),ms||2200);}
function pop(t,c){const p=document.createElement('div');p.className='pop';p.textContent=t;if(c)p.style.color=c;$('pops').appendChild(p);setTimeout(()=>p.remove(),1100);}
let flashT=0;function flash(){$('flash').style.opacity=.35;clearTimeout(flashT);flashT=setTimeout(()=>$('flash').style.opacity=0,90);}
function hud(){$('pCoins').textContent='🪙 '+S.coins;const l=levelOf(S.xp),a=(l-1)*(l-1)*40,b=l*l*40;$('pXp').lastElementChild.textContent='Lv '+l+(roadLeft()?' 🎁':'');$('pXp').firstElementChild.style.width=(100*(S.xp-a)/(b-a))+'%';
 $('pCombo').classList.toggle('hide',S.combo<2);$('pCombo').textContent='🔥 x'+S.combo;const on=S.mode==='student'&&S.roundOn;$('pScore').classList.toggle('hide',!on);$('pTime').classList.toggle('hide',!on);$('pScore').textContent='⭐ '+S.roundScore;$('pTime').textContent='⏱ '+Math.floor(S.left/60)+':'+String(Math.floor(S.left%60)).padStart(2,'0');}
function addCoins(n){S.coins+=Math.round(n);save();hud();}
function addScore(n,bonus){ // bonus = coins only, no round stars
 const l=levelOf(S.xp),c=Math.round(n*(1+petBonus()));S.coins+=c;S.xp+=n*(1+pow('xp'));if(S.roundOn&&!bonus)S.roundScore+=n;pop('+'+c+' 🪙','#ffe27a');
 if(levelOf(S.xp)>l){SND.lvl();S.coins+=25;toast('Level '+levelOf(S.xp)+'! Tap your level to open a gift.',3000);if(me&&!run){me.userData.happy=2;burst(me.position.x,me.position.y+3,me.position.z,PARTY,40,9);}}save();hud();}
function answered(subj,ok){const i=SUBJ.indexOf(subj);if(i>=0){S.st[i*2+(ok?0:1)]++;fit(subj,ok);}if(ok){SND.ok();for(const k in skCd)skCd[k]-=8;qAdd('ans',1);S.tot.r++;S.bk=Math.min(500,S.bk+1);}else{SND.no();if(S.guard){S.guard=false;pop('COMBO SAVED!','#8dffb8');}else S.combo=0;}hud();}
function reward(subj,first){if(first){S.combo++;S.tot.cb=Math.max(S.tot.cb,S.combo);if(S.combo%5===0&&pow('rain')){addCoins(40);pop('COIN RAIN! +40','#ffe45c');if(me&&!run)for(let i=0;i<26;i++)puff(me.position.x+(Math.random()-.5)*6,me.position.y+6+Math.random()*3,me.position.z+(Math.random()-.5)*6,0xffd23f,{vy:-3,g:5,life:1.4,s:.3});}if(S.combo>=4)qAdd('combo',4,true);}answered(subj,true);addScore(10+Math.min(S.combo,10)*2);if(S.combo>=3)pop(S.combo+' combo!','#ff9f5a');if(me)me.userData.happy=1.4;}
// quests
function fillQuests(){while(S.quests.length<3){let k,t=0;do{k=QORDER[S.qn%QORDER.length];S.qn++;}while(S.quests.some(q=>q.k===k)&&++t<20);S.quests.push({k,n:0});}}
function drawQuests(){$('side').innerHTML=storyCard()+S.quests.map((q,i)=>{const Q=QUESTS[q.k];return `<div class="qst${i||(S.story.on&&S.story.s<8)?'':' first'}">${Q[0]} <b>${Math.min(q.n,Q[1])}/${Q[1]}</b> · 🪙${qPrize(Q)}<u><i style="width:${100*Math.min(1,q.n/Q[1])}%"></i></u></div>`;}).join('');}
function qAdd(k,n,set){let hit=false;S.quests.forEach(q=>{if(q.k!==k)return;q.n=set?Math.max(q.n,n):q.n+n;hit=true;});if(!hit)return;
 const done=S.quests.filter(q=>q.n>=QUESTS[q.k][1]);S.quests=S.quests.filter(q=>q.n<QUESTS[q.k][1]);done.forEach(q=>{const Q=QUESTS[q.k];const pz=qPrize(Q);addCoins(pz);setTimeout(()=>{toast('Quest done: '+Q[0]+'. +'+pz+' coins',3000);SND.win();},700);});fillQuests();drawQuests();save();}

/* ---------- 9. QUESTION SYSTEM (banner + answer orbs) ---------- */
let Qn=null,orbs=[],orbC=null;
const pickSubj=()=>S.focus!=='all'?S.focus:S.subj!=='all'?S.subj:pick(SUBJ);
function setQ2(o){Qn=o;Qn.dead=[];Qn.miss=0;Qn.ci=Qn.opts.findIndex(x=>x.c);drawBan();if(S.read)speak(Qn.q.split(' / ')[0],Qn.s);}
const newQ=()=>{const s=pickSubj();return pickQ(s,gFor(s));}; // every subject has its own level: see core.js
function drawBan(done){const b=$('ban');if(!Qn){b.classList.add('hide');return;}b.style.setProperty('--s',SUBJ_CSS[Qn.s]);
 b.innerHTML='<div class="t">'+esc(Qn.q).replace(' / ','<br><small>')+'</small></div><div class="o">'+Qn.opts.map((o,i)=>`<div class="c${'abc'[i]}${Qn.dead.includes(i)?' x':''}${done&&i===Qn.ci?' y':''}">${'ABC'[i]}. ${esc(o.t).replace(' / ','<br>')}</div>`).join('')+'</div><button class="spk" aria-label="Read aloud">🔊</button>';
 b.querySelector('.spk').onclick=()=>speak(Qn.q.split(' / ')[0]+'. '+Qn.opts.map((o,i)=>'ABC'[i]+', '+o.t.split(' / ')[0]).join('. '),Qn.s);b.classList.remove('hide');}
function hideQ(){Qn=null;drawBan();}
function tryAns(i){ // the player touched answer i. Returns true if correct.
 if(!Qn||Qn.dead.includes(i))return false;if(i===Qn.ci){noteRight(Qn,!Qn.miss);reward(Qn.s,!Qn.miss);drawBan(true);return true;}Qn.miss++;noteMiss(Qn);Qn.dead.push(i);answered(Qn.s,false);drawBan();return false;}
function clearOrbs(){orbs.forEach(o=>drop(o.g));orbs=[];orbC=null;}
// "dir" puts the three orbs side by side in that direction and turns the camera to them
function askOrbs(x,z,r,onRight,onWrong,rot,quiet,dir){clearOrbs();setQ2(newQ());orbC={x,z,r,onRight,onWrong,quiet};
 Qn.opts.forEach((o,i)=>{const a=dir===undefined?(rot||0)+i/3*TAU:dir+(i-1)*.62,g=new THREE.Group();g.position.set(x+Math.cos(a)*r,0,z+Math.sin(a)*r);(dun?dunG:area?area.g:world).add(g);mesh(sph(.85,20),M(ABC3[i],{glow:.35}),0,1.6,0,g);const h=halo(ABC3[i],5,.55);h.position.y=1.6;g.add(h);
  const ring=new THREE.Mesh(G('oring',()=>new THREE.RingGeometry(1.3,1.7,32)),glowM(ABC3[i],.8));ring.rotation.x=-Math.PI/2;ring.position.y=.12;g.add(ring);const bm=new THREE.Mesh(G('beam',()=>new THREE.CylinderGeometry(.55,.9,9,16,1,true)),glowM(ABC3[i],.16));bm.position.y=4.5;g.add(bm);
  const l=label(o.t,ABC[i],5.2,'ABC'[i]);l.position.y=4;g.add(l);orbs.push({g,i,x:g.position.x,z:g.position.z});burst(g.position.x,1.6,g.position.z,ABC3[i],8,4);});if(dir!==undefined){C.yaw=Math.atan2(-Math.cos(dir),-Math.sin(dir));C.hold=2.5;}SND.pop();}
function stepOrbs(t){if(!orbC)return;const p=me.position;for(const o of orbs){o.g.children[0].position.y=1.6+Math.sin(t*3+o.i)*.18;
  if(!o.gone&&Math.hypot(p.x-o.x,p.z-o.z)<1.9&&p.y<3){if(!tryAns(o.i)){o.gone=true;burst(o.x,1.6,o.z,0x8088a8,22,7);drop(o.g);shakeCam(.3);const w=orbC.onWrong;if(w)w();else toast('Not that one. Try another orb!');return;}
   burst(o.x,1.8,o.z,PARTY,44,10);const f=orbC.onRight,first=!Qn.miss;clearOrbs();setTimeout(()=>{if(!orbC&&!tw.live)hideQ();},900);f(first,o);return;}}
 if(!orbC.quiet&&Math.hypot(p.x-orbC.x,p.z-orbC.z)>orbC.r+13){clearOrbs();hideQ();}}
