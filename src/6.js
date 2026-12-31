// Makes one more question from the word lists, e.g. "Opposite of big?"
const ingOf=w=>/^(run|sit|swim|begin|forget)$/.test(w)?w+w.slice(-1)+'ing':/[^e]e$/.test(w)?w.slice(0,-1)+'ing':w+'ing',sOf=w=>/(ch|sh|o|x|s)$/.test(w)?w+'es':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ies':w+'s'; // running, taking, goes, flies
function genQ(subj,b){
 const kinds=subj==='english'?['opp','plural','past','syn']:['enbm','enbm','lawan','seerti','bil'];
 const k=pick(kinds.filter(x=>GEN[x][b])),L=GEN[k][b],p=pick(L);
 let wrong=shuffle([...new Set(L.map(x=>x[1]))].filter(x=>x!==p[1]&&x!==p[0]));
 const T={opp:`Opposite of "${p[0]}"?`,plural:`One ${p[0]}, two ___`,past:`Past tense of "${p[0]}"?`,syn:`Same meaning as "${p[0]}"?`,
  enbm:`"${p[0]}" dalam Bahasa Malaysia ialah…`,lawan:`Lawan bagi "${p[0]}" ialah…`,seerti:`Kata seerti "${p[0]}" ialah…`,bil:`Penjodoh bilangan: ___ ${p[0]}`};
 if(k==='plural')wrong=PLWRONG[p[0]]||[p[0]+'s',p[0]+'es',p[0]+'en'].filter(x=>x!==p[1]);
 if(k==='past')wrong=[ingOf(p[0]),b?(/e$/.test(p[0])?p[0]+'d':p[0]+'ed'):sOf(p[0]),sOf(p[0])].filter(x=>x!==p[1]);
 return {q:T[k],o:[p[1],wrong[0],wrong[1]]};
}
const recent=[];
function pickQ(subj,grade){const again=missQ(subj);if(again)return again; // now and then an old mistake comes back
  // returns {s,q,opts:[{t,c}]} with 3 choices, and avoids repeats
 for(let t=0;t<12;t++){
  let r;const cu=customQ.filter(c=>c.s===subj);
  if(cu.length&&Math.random()<.5){const q=pick(cu);r={q:q.q,opts:q.o.map((x,i)=>({t:x,c:i===0}))};}
  else if(subj==='math')r=Math.random()<.35?mathQ(grade):mathX(grade);
  else{const b=band(grade),q=(subj!=='sej'&&Math.random()<.4)?genQ(subj,b):bankQ(subj,b);r={q:q.q,opts:q.o.map((x,i)=>({t:x,c:i===0}))};}
  if(recent.includes(r.q)&&t<11)continue;
  recent.push(r.q);if(recent.length>40)recent.shift();
  const right=r.opts.find(o=>o.c),wr=shuffle(r.opts.filter(o=>!o.c)).slice(0,2);
  return {s:subj,q:r.q,opts:shuffle([right].concat(wr))};
 }
}

/* ---------- 3. SAVE (progress stays on this computer) ---------- */
const $=id=>document.getElementById(id);
const S={mode:'menu',zone:'hub',name:'Player',color:COLORS[1],skin:SKINS[1],hair:0,hairc:HAIRC[0],hat:'none',trail:'none',grade:4,coins:CFG.startCoins,xp:0,
 owned:['none'],trails:['none'],pets:{},eq:[],plots:[null,null,null,null,null,null],best:0,bossWins:0,beat:0,med:[],blaster:'none',blasters:['none'],armor:'none',armors:['none'],seen:0,day:{d:'',n:0},pot:{heart:1,time:1,hint:1},furn:{path:4,flowers:2,chair:1},home:{lv:4,own:[0,4],it:[],up:{},w:0,f:0,ow:[]},hg:'',tot:{r:0,cb:0,h:0,d:0,ds:''},likes:[0,0],goals:{d:'',n:0},quests:[],qn:0,subj:'all',calm:false,mute:false,music:true,lock:true,tapw:true,brk:30,miss:[],big:false,read:false,
 combo:0,roundScore:0,roundOn:false,focus:'all',tGrade:0,tCalm:false,roundId:-1,left:0,id:'',code:'',paused:false,ride:'none',rides:['none'],relics:[],temple:0,chest:{d:'',got:[]},hd:{d:'',got:[]},story:{s:0,n:0,done:0,on:1},st2:{s:0,n:0,done:0},st3:{s:0,n:0,done:0},road:1,ad:{},eqb:0,lvls:[],lvb:{},cf:0,stk:[],sq:{d:'',n:0},bk:0,tw:0,twd:'',kt:[0,0,0],en:80,ill:'',pk:'',nt:900,jb:{},jp:{},jd:{d:'',l:[]},sv:{n:0,d:''},st:[0,0,0,0,0,0,0,0],em:{i:-1,s:0},gs:null,mid:null};
const KEEP=['name','color','skin','hair','hairc','hat','trail','grade','coins','xp','owned','trails','pets','eq','plots','best','bossWins','beat','med','blaster','blasters','armor','armors','seen','day','pot','furn','home','hg','tot','likes','goals','quests','qn','subj','calm','mute','music','big','read','lock','tapw','brk','miss','ride','rides','relics','temple','chest','hd','story','st2','st3','road','ad','eqb','lvls','lvb','cf','stk','sq','bk','tw','twd','kt','en','ill','pk','nt','jb','jp','jd','sv'];
function load(){try{
 const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};let j=rd('abw3');if(!j||typeof j!=='object')j=rd('abw3_backup');else try{localStorage.setItem('abw3_backup',JSON.stringify(j));}catch(e){} // a second copy, used if the first one is missing or broken
 if(!j){const o=JSON.parse(localStorage.getItem('abw2')||'null');if(o)j={name:o.name,grade:o.grade,coins:Math.max(CFG.startCoins,num(o.coins)),xp:num(o.xp)};} // bring v2 coins along
 if(!j)return;
 KEEP.forEach(k=>{if(k in j&&typeof j[k]===typeof S[k]&&Array.isArray(j[k])===Array.isArray(S[k])&&j[k]!==null)S[k]=j[k];});
 // safety: throw away anything that does not make sense
 S.name=clean(S.name,14)||'Player';S.grade=clamp(Math.round(num(S.grade)),1,7);S.coins=Math.max(0,Math.floor(num(S.coins)));S.xp=Math.max(0,num(S.xp));S.hair=clamp(num(S.hair)|0,0,HAIRS.length-1);
 S.owned=S.owned.filter(x=>HATS.some(h=>h[0]===x));if(!S.owned.includes('none'))S.owned.push('none');if(!S.owned.includes(S.hat))S.hat='none';
 S.trails=S.trails.filter(x=>TRAILS.some(h=>h[0]===x));if(!S.trails.includes('none'))S.trails.push('none');if(!S.trails.includes(S.trail))S.trail='none';
 Object.keys(S.pets).forEach(k=>{if(!PETS[k])delete S.pets[k];else S.pets[k]=clamp(num(S.pets[k])|0,1,9);});S.eq=S.eq.filter(k=>S.pets[k]).slice(0,3);
 S.plots=[0,1,2,3,4,5].map(i=>{const p=S.plots[i];return p&&SEEDS[p.s]?{s:p.s,end:num(p.end),dur:num(p.dur)||60,m:clamp(num(p.m)|0,0,2),w:num(p.w)}:null;});
 S.rides=S.rides.filter(x=>RIDES.some(h=>h[0]===x));if(!S.rides.includes('none'))S.rides.push('none');if(!S.rides.includes(S.ride))S.ride='none';S.relics=RELICS.map(r=>r[0]).filter(k=>S.relics.includes(k));S.temple=num(S.temple);S.beat=clamp(num(S.beat)|0,0,BOSSES.length);if(num(S.bossWins)>0)S.beat=Math.max(1,S.beat);S.med=BOSSES.map((b,i)=>Math.max(clamp(num(S.med[i])|0,0,3),i<S.beat?1:0));
 [['blaster','blasters',BLASTERS],['armor','armors',ARMORS]].forEach(q=>{S[q[1]]=S[q[1]].filter(x=>q[2].some(h=>h[0]===x));if(!S[q[1]].includes('none'))S[q[1]].push('none');if(!S[q[1]].includes(S[q[0]]))S[q[0]]='none';});S.seen=num(S.seen);S.likes=[num(S.likes[0]),num(S.likes[1])];S.goals={d:String(S.goals.d),n:num(S.goals.n)};{const c=(o,L,m)=>{const r={};L.forEach(q=>{const n=clamp(num(o[q[0]])|0,0,m);if(n)r[q[0]]=n;});return r;};S.pot=c(S.pot,POTS,9);S.furn=c(S.furn,FURN,40);const left=Object.assign({},S.furn);S.home=fixHome(S.home,left);}S.miss=fixMiss(S.miss);if(!BRKS.includes(S.brk))S.brk=30;S.hg=String(S.hg);S.tot={r:num(S.tot.r),cb:num(S.tot.cb),h:num(S.tot.h),d:num(S.tot.d),ds:String(S.tot.ds)};if(!('tot' in j))S.tot.r=Math.min(300,Math.floor(S.xp/25)); // older saves: a fair guess of the right answers so far
 S.day={d:String(S.day.d),n:clamp(num(S.day.n)|0,0,7)};S.chest={d:String(S.chest.d),got:Array.isArray(S.chest.got)?S.chest.got:[]};
 S.st2={s:clamp(num(S.st2.s)|0,0,7),n:clamp(num(S.st2.n)|0,0,3),done:num(S.st2.done)?1:0};S.st3={s:clamp(num(S.st3.s)|0,0,5),n:clamp(num(S.st3.n)|0,0,3),done:num(S.st3.done)?1:0};S.road=clamp(num(S.road)|0,1,RMAX);S.eqb=clamp(num(S.eqb)|0,0,999);S.cf=clamp(num(S.cf)|0,0,60);S.lvls=fixMine(S.lvls);S.stk=[...new Set(S.stk)].filter(k=>typeof k==='string'&&STKA[k]);S.sq={d:String(S.sq.d),n:num(S.sq.n)};S.bk=clamp(num(S.bk)|0,0,500);S.tw=clamp(num(S.tw)|0,0,99999);S.twd=String(S.twd);S.kt=[0,1,2].map(i=>clamp(num(S.kt[i]),0,900));S.en=clamp(num(S.en),0,100);if(!ILLS[S.ill])S.ill='';if(!S.pets[S.pk]||!PETS[S.pk])S.pk='';S.nt=clamp(num(S.nt),60,3600);{const o={};CITY.forEach(q=>{if(q.id in S.jb)o[q.id]=clamp(num(S.jb[q.id])|0,0,9999);});S.jb=o;const p={};CITY.forEach(q=>{if(q.id in o)p[q.id]=clamp(num(S.jp[q.id])|0,0,3);});S.jp=p;}S.jd={d:String(S.jd.d),l:Array.isArray(S.jd.l)?S.jd.l.filter(x=>typeof x==='string').slice(0,30):[]};S.sv={n:clamp(num(S.sv.n)|0,0,100000),d:String(S.sv.d)};{const o={};Object.keys(S.lvb).slice(0,60).forEach(k=>{const v=num(S.lvb[k]);if(v>0&&/^[a-z0-9]{6,20}$/.test(k))o[k]=v;});S.lvb=o;}{const o={};SUBJ.forEach(k=>{const v=S.ad[k];if(Array.isArray(v))o[k]=[clamp(num(v[0])|0,-2,2),clamp(num(v[1])|0,-6,10)];});S.ad=o;}
 S.hd={d:String(S.hd.d),got:Array.isArray(S.hd.got)?S.hd.got.filter(x=>typeof x==='string').slice(0,60):[]};S.story={s:clamp(num(S.story.s)|0,0,8),n:clamp(num(S.story.n)|0,0,4),done:num(S.story.done)?1:0,on:num(S.story.on)?1:0};
 if(!['all'].concat(SUBJ).includes(S.subj))S.subj='all';
 S.quests=S.quests.filter(q=>q&&QUESTS[q.k]).map(q=>({k:q.k,n:num(q.n)}));
}catch(e){}}
let saveT=0;function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,250);}
let noSave=false; // true while a saved game is being brought in
function saveNow(){if(noSave)return;try{const o={};KEEP.forEach(k=>o[k]=S[k]);localStorage.setItem('abw3',JSON.stringify(o));}catch(e){}}
// quests: [text, goal, reward, where the arrow points]
const QUESTS={ans:['Answer 6 questions correctly',6,60,'tower'],tower:['Clear 3 Sky Tower levels',3,80,'tower'],run:['Finish a Brain Run',1,60,'run'],hatch:['Hatch a pet egg',1,40,'eggs'],
 plant:['Plant 2 seeds',2,30,'garden'],harvest:['Harvest 2 plants',2,70,'garden'],boss:['Beat the boss',1,120,'boss'],temple:['Finish the Lost Temple',1,120,'temple'],hard:['Beat a boss on Hard',1,400,'boss'],boss3:['Beat 3 bosses',3,300,'boss'],chest:['Find 2 hidden chests',2,60,null],coin:['Collect 15 gold coins',15,40,'hub'],combo:['Get a 4 combo',4,70,'run'],arcade:['Play 1 arcade game',1,40,'arcade']};
const QORDER=['hatch','temple','run','tower','chest','plant','boss','coin','harvest','boss3','combo','arcade','hard','ans'];
const qPrize=Q=>Math.round(Q[2]*Math.min(5,1+.25*Math.floor(S.qn/QORDER.length))*(1+pow('quest')));
const effGrade=()=>S.tGrade||S.grade, calm=()=>S.calm||S.tCalm, levelOf=xp=>1+Math.floor(Math.sqrt(xp/40));
const petBonus=()=>Math.min(CFG.petCap,S.eq.reduce((t,k)=>t+PETS[k].b*(1+.15*(S.pets[k]-1)),0)+.05*S.relics.length)+pow('coin');


/* ---------- 4. GRAPHICS KIT ---------- */
const canvas=$('c'),TAU=Math.PI*2;
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
let quality=2;const setQ=q=>{quality=q;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,[.75,1,1.75][q]));renderer.shadowMap.enabled=q>0;sun.castShadow=q>0;resize();};
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(58,1,.1,700);
const world=new THREE.Group(),runG=new THREE.Group();scene.add(world,runG);runG.visible=false;
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
scene.fog=new THREE.Fog(lin(0xbfe6ff),110,380);
const hemi=new THREE.HemisphereLight(lin(0xffffff),lin(0x9db4e8),.62);scene.add(hemi);
const sun=new THREE.DirectionalLight(lin(0xfff0d2),.78);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:10,far:170});scene.add(sun,sun.target);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}
addEventListener('resize',resize);
// cartoon shading: light falls in 4 clear steps
const ramp=new THREE.DataTexture(new Uint8Array([120,185,235,255]),4,1,THREE.LuminanceFormat);ramp.minFilter=ramp.magFilter=THREE.NearestFilter;ramp.needsUpdate=true;
const mats={};
function M(h,o){const k=h+JSON.stringify(o||0);if(mats[k])return mats[k];const m=new THREE.MeshToonMaterial({color:lin(h),gradientMap:ramp});
 if(o){if(o.glow)m.emissive=lin(h).multiplyScalar(o.glow);if(o.a){m.transparent=true;m.opacity=o.a;}if(o.two)m.side=THREE.DoubleSide;if(o.vc){m.vertexColors=true;m.color.set(0xffffff);}}return mats[k]=m;}
const glowM=(h,a)=>new THREE.MeshBasicMaterial({color:lin(h),transparent:true,opacity:a,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
const geos={};
function G(k,f){return geos[k]||(geos[k]=f());}
function rbox(w,h,d,r){return G('rb'+[w,h,d,r],()=>{ // box with soft round corners
 const g=new THREE.BoxGeometry(w,h,d,6,6,6),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);
  c.set(clamp(v.x,-w/2+r,w/2-r),clamp(v.y,-h/2+r,h/2-r),clamp(v.z,-d/2+r,d/2-r));v.sub(c);if(v.lengthSq()<1e-9)v.fromBufferAttribute(n,i);v.normalize();
  n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r);}return g;});}
const sph=(r,s)=>G('s'+r+'_'+(s||16),()=>new THREE.SphereGeometry(r,s||16,Math.ceil((s||16)*.7)));
const cyl=(a,b,h,s)=>G('c'+[a,b,h,s],()=>new THREE.CylinderGeometry(a,b,h,s||20));
const cone=(r,h,s)=>G('k'+[r,h,s],()=>new THREE.ConeGeometry(r,h,s||16));
const tor=(r,t,a)=>G('t'+[r,t,a],()=>new THREE.TorusGeometry(r,t,12,36,a||TAU));
function mesh(g,m,x,y,z,par,cast){const o=new THREE.Mesh(g,typeof m==='number'?M(m):m);o.position.set(x||0,y||0,z||0);if(cast!==false)o.castShadow=true;if(par)par.add(o);return o;}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
const FONT='Fredoka,"Baloo 2",system-ui,sans-serif';
function label(text,css,size,letter){ // floating sign that always faces the player
 const lines=String(text).split(' / ');if(lines.length===1&&text.length>17){const m=text.lastIndexOf(' ',Math.ceil(text.length/2)+3);if(m>0)lines.splice(0,1,text.slice(0,m),text.slice(m+1));}
 const t=tex(512,200,(x,w,h)=>{x.fillStyle=css||'#1b2350';rr(x,6,6,w-12,h-12,46);x.fill();x.lineWidth=9;x.strokeStyle='#fff';x.stroke();
  let L=26;if(letter){x.fillStyle='#fff';x.beginPath();x.arc(76,h/2,46,0,TAU);x.fill();x.fillStyle=css;x.font='700 66px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(letter,76,h/2+4);L=132;}
  const W=w-L-28;let f=lines.length>1?62:88;x.font='600 '+f+'px '+FONT;while(f>20&&lines.some(l=>x.measureText(l).width>W)){f-=3;x.font='600 '+f+'px '+FONT;}
  x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';lines.forEach((l,i)=>x.fillText(l,L+W/2,h/2+4+(i-(lines.length-1)/2)*f*1.06));});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false}));s.scale.set(size||5,(size||5)*200/512,1);s.renderOrder=5;return s;}
function drop(o){if(!o)return;if(o.parent)o.parent.remove(o);o.traverse(c=>{if(c.isSprite&&c.material.map){c.material.map.dispose();c.material.dispose();}});}
const softT=tex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);});
function halo(h,s,a){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:lin(h),transparent:true,opacity:a||.7,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.scale.set(s,s,1);return m;}
// sky: colour fade + sun glow
const skyU={top:{value:new THREE.Color(0x2f8dff)},mid:{value:new THREE.Color(0xbfe6ff)},low:{value:new THREE.Color(0xeef8ff)},sd:{value:new THREE.Vector3(.45,.42,-.79)},star:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(600,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 d;uniform vec3 top,mid,low,sd;uniform float star;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(d);vec3 c=n.y>0.?mix(mid,top,pow(n.y,.55)):mix(mid,low,min(1.,-n.y*3.));float s=max(0.,dot(n,normalize(sd)));c+=vec3(1.,.85,.55)*(pow(s,350.)*1.2+pow(s,14.)*.22)*(1.-star);vec3 g=floor(n*110.);c+=star*step(.9965,h(g))*vec3(.9);gl_FragColor=vec4(c,1.);}'}));scene.add(sky);
// particles: 420 little cubes that we reuse
const PN=420,pMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({fog:false}),PN),parts=[];pMesh.frustumCulled=false;scene.add(pMesh);
const zeroM=new THREE.Matrix4().makeScale(0,0,0),D=new THREE.Object3D();let pI=0;
for(let i=0;i<PN;i++){parts.push({l:0});pMesh.setMatrixAt(i,zeroM);pMesh.setColorAt(i,lin(0xffffff));}
function puff(x,y,z,col,o){o=o||{};const p=parts[pI];p.x=x;p.y=y;p.z=z;p.vx=o.vx||0;p.vy=o.vy||0;p.vz=o.vz||0;p.g=o.g===undefined?14:o.g;p.l=p.L=o.life||.8;p.s=o.s||.22;p.r=Math.random()*6;pMesh.setColorAt(pI,lin(col));pMesh.instanceColor.needsUpdate=true;pI=(pI+1)%PN;}
function burst(x,y,z,cols,n,pow){for(let i=0;i<n;i++){const a=Math.random()*TAU,u=Math.random(),v=(pow||7)*(.4+Math.random()*.6);puff(x,y,z,Array.isArray(cols)?pick(cols):cols,{vx:Math.cos(a)*v*(1-u*.5),vz:Math.sin(a)*v*(1-u*.5),vy:v*(.3+u),life:.6+Math.random()*.7,s:.14+Math.random()*.2});}}
const PARTY=[0xff4f6d,0xffc21a,0x1fc97a,0x1e9bff,0xa855f7,0xffffff];
function stepParts(dt){for(let i=0;i<PN;i++){const p=parts[i];if(p.l<=0)continue;p.l-=dt;if(p.l<=0){pMesh.setMatrixAt(i,zeroM);continue;}
 p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=dt*6;D.position.set(p.x,p.y,p.z);D.rotation.set(p.r,p.r*.7,0);D.scale.setScalar(p.s*Math.min(1,p.l/p.L*1.6));D.updateMatrix();pMesh.setMatrixAt(i,D.matrix);}
 pMesh.instanceMatrix.needsUpdate=true;}

/* ---------- 5. CHARACTERS (avatar, hats, pets, boss) ---------- */
const faces={};
function faceTex(k){return faces[k]||(faces[k]=tex(256,256,x=>{x.fillStyle='#1d1a2b';
 [76,180].forEach(a=>{if(k==='blink'){x.fillRect(a-22,118,44,10);}else{x.beginPath();x.ellipse(a,116,19,30,0,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(a+6,102,8,0,TAU);x.fill();x.fillStyle='#1d1a2b';}});
 x.fillStyle='rgba(255,110,120,.45)';[42,214].forEach(a=>{x.beginPath();x.ellipse(a,160,20,12,0,0,TAU);x.fill();});
 x.beginPath();if(k==='happy'){x.fillStyle='#7a1f33';x.arc(128,158,28,0,Math.PI);x.fill();}else{x.lineWidth=9;x.lineCap='round';x.strokeStyle='#1d1a2b';x.arc(128,150,24,.25,Math.PI-.25);x.stroke();}}));}
function makeHat(id){const h=new THREE.Group();if(HATX[id]){HATX[id](h);return h;}
 if(id==='cap'){mesh(sph(.56),0xe5294b,0,-.02,0,h).scale.y=.62;mesh(rbox(.7,.09,.5,.04),0xb3142f,0,.02,.6,h);mesh(sph(.08,8),0xffffff,0,.35,0,h);}
 else if(id==='ears')[-1,1].forEach(s=>{const e=mesh(cone(.24,.46,4),0x2b2b45,s*.32,.18,0,h);e.rotation.z=-s*.2;mesh(cone(.13,.28,4),0xff8fb0,s*.31,.15,.09,h).rotation.z=-s*.2;});
 else if(id==='headset'){const t=mesh(tor(.58,.07,Math.PI),0x2b2b45,0,-.38,0,h);[-1,1].forEach(s=>{const c=mesh(cyl(.21,.21,.17),0x30e0ff,s*.6,-.42,0,h);c.rotation.z=Math.PI/2;});}
 else if(id==='wizard'){mesh(cyl(.78,.78,.07),0x5b34c9,0,0,0,h);const c=mesh(cone(.5,1.1),0x5b34c9,0,.55,0,h);c.rotation.z=.12;mesh(tor(.46,.06),0xffc21a,0,.1,0,h).rotation.x=Math.PI/2;for(let i=0;i<4;i++)mesh(G('oc',()=>new THREE.OctahedronGeometry(.09)),M(0xffe066,{glow:.6}),Math.cos(i*1.7)*.33,.3+i*.13,Math.sin(i*1.7)*.33,h,false);}
 else if(id==='halo'){mesh(tor(.44,.07),M(0xfff07a,{glow:.9}),0,.42,0,h,false).rotation.x=Math.PI/2;}
 else if(id==='tophat'){mesh(cyl(.74,.74,.07),0x23233a,0,0,0,h);mesh(cyl(.5,.44,.72),0x23233a,0,.38,0,h);mesh(cyl(.46,.455,.16),0xe5294b,0,.13,0,h);}
 else if(id==='crown'){const g=M(0xffc21a,{glow:.25});mesh(cyl(.5,.46,.3,24),g,0,.12,0,h);for(let i=0;i<6;i++){const a=i/6*TAU;mesh(cone(.13,.32,4),g,Math.cos(a)*.42,.38,Math.sin(a)*.42,h);mesh(sph(.07,8),[0xff4f6d,0x1e9bff][i%2],Math.cos(a)*.42,.56,Math.sin(a)*.42,h);}}
 else if(id==='chef'){mesh(cyl(.5,.48,.4),0xffffff,0,.12,0,h);[[0,.55,0,.45],[.32,.45,.1,.32],[-.32,.45,.1,.32],[0,.45,-.3,.32]].forEach(q=>mesh(sph(q[3],14),0xffffff,q[0],q[1],q[2],h));}
 else if(id==='pirate'){mesh(rbox(1.5,.5,.35,.15),0x23233a,0,.25,.3,h);mesh(rbox(1.2,.62,.8,.25),0x23233a,0,.2,-.05,h);mesh(rbox(1.55,.09,.38,.04),0xffc21a,0,.5,.3,h);mesh(sph(.15,10),0xffffff,0,.27,.5,h,false);}
 else if(id==='ninja'){mesh(rbox(1.14,.26,1.04,.1),0xb3142f,0,-.22,0,h);[-1,1].forEach(s=>{const r=mesh(rbox(.16,.75,.07,.03),0xb3142f,s*.12,-.45,-.68,h);r.rotation.z=s*.35;r.rotation.x=.4;});mesh(rbox(.4,.2,.08,.04),0xdfe5f5,0,-.22,.53,h,false);}
 else if(id==='shark'){mesh(rbox(1.25,.75,1.2,.35),0x5f86a8,0,.12,-.02,h);mesh(cone(.3,.75,4),0x5f86a8,0,.75,-.15,h).rotation.x=-.3;for(let i=0;i<6;i++)mesh(cone(.09,.2,4),0xffffff,(i-2.5)*.18,-.26,.56,h,false).rotation.x=Math.PI;[-1,1].forEach(s=>mesh(sph(.1,8),0x17162a,s*.5,.2,.42,h,false));}
 else if(id==='astro'){mesh(sph(.95,24),M(0xbfeaff,{a:.32}),0,-.45,0,h,false);mesh(tor(.78,.13),0xffffff,0,-1,0,h).rotation.x=Math.PI/2;mesh(cyl(.04,.04,.4,6),0xdfe5f5,.4,.55,0,h);mesh(sph(.11,8),M(0xff4f6d,{glow:.8}),.4,.78,0,h,false);}
 else if(id==='flower')for(let i=0;i<9;i++){const a=i/9*TAU,c=[0xff4f6d,0xffb300,0xa855f7][i%3],x=Math.cos(a)*.54,z=Math.sin(a)*.5;for(let k=0;k<5;k++){const b=k/5*TAU;mesh(sph(.085,8),c,x+Math.cos(b)*.1,.1+Math.sin(b)*.1,z,h,false);}mesh(sph(.07,8),0xfff3a8,x*1.08,.1,z*1.08,h,false);}
 else if(id==='dragonh')[-1,1].forEach(s=>{const c=new THREE.Group();c.position.set(s*.36,.1,-.05);c.rotation.z=-s*.5;const m=M(0xe5294b,{glow:.25});mesh(cone(.2,.7,10),m,0,.3,0,c);const e=mesh(cone(.12,.55,10),M(0xffc21a,{glow:.4}),s*.07,.75,-.08,c);e.rotation.z=s*.35;h.add(c);});
 else if(id==='galaxy'){const m=M(0xb06bff,{glow:.6});mesh(cyl(.56,.48,.32,24),m,0,.12,0,h);for(let i=0;i<8;i++){const a=i/8*TAU;mesh(cone(.12,i%2?.35:.6,4),M(0x7df9ff,{glow:.8}),Math.cos(a)*.48,i%2?.42:.52,Math.sin(a)*.48,h,false);}const r=mesh(tor(.85,.04),M(0xffe27a,{glow:.8}),0,.3,0,h,false);r.rotation.x=1.3;h.add(halo(0xb06bff,2.6,.5));}
 return h;}
function makeBlaster(id){const q=BLASTERS.find(b=>b[0]===id)||BLASTERS[0],i=BLASTERS.indexOf(q),g=new THREE.Group(),m=M(q[4],{glow:.6});mesh(rbox(.26,.32,.9+i*.06,.09),0x39406b,0,0,.1,g);mesh(cyl(.13+i*.018,.17+i*.018,.5,14),m,0,.03,.7,g).rotation.x=Math.PI/2;mesh(rbox(.18,.4,.2,.06),0x2b2b45,0,-.3,-.1,g);mesh(sph(.15+i*.02,12),m,0,.25,0,g,false);if(i>2)[-1,1].forEach(s=>mesh(cone(.1,.5,5),m,s*.22,.05,.3,g).rotation.x=Math.PI/2);if(i>3)g.add(halo(q[4],1.6,.5));return g;}
function makeArmor(id){const q=ARMORS.find(b=>b[0]===id),g=new THREE.Group();if(!q||!q[3])return g;const m=q[3]>2?M(q[4],{glow:.3}):M(q[4]),e=q[3]>4?M(0xffc21a,{glow:.4}):0xffffff;mesh(rbox(1.1,.86,.74,.22),m,0,0,0,g);mesh(G('star',()=>new THREE.OctahedronGeometry(.14)),e,0,.08,.39,g,false).scale.set(1.5,1.5,.5);[-1,1].forEach(s=>{mesh(sph(.29,14),m,s*.64,.36,0,g).scale.y=.8;if(q[3]>2)mesh(cone(.12,.4,6),e,s*.72,.66,0,g).rotation.z=-s*.4;});return g;}
function makeHair(style,c){const h=new THREE.Group();
 if(style===4){const m=mesh(rbox(1.24,1.16,1.14,.42),c,0,.0,-.1,h);mesh(cone(.82,.8,20),c,0,-.62,-.02,h).scale.z=.75;return h;} // tudung
 mesh(rbox(1.16,.5,1.08,.22),c,0,.34,-.03,h);mesh(rbox(1.14,.85,.35,.15),c,0,.05,-.42,h);
 if(style===0)mesh(rbox(.8,.26,.3,.12),c,-.12,.32,.42,h).rotation.z=.12;
 if(style===1)for(let i=0;i<7;i++){const s=mesh(cone(.2,.5,6),c,(i%4-1.5)*.28,.66,(i>3?-.3:.15),h);s.rotation.z=-(i%4-1.5)*.35;s.rotation.x=i>3?-.4:.25;}
 if(style>=2)mesh(rbox(1.0,.22,.24,.1),c,0,.34,.44,h);
 if(style===2){mesh(rbox(1.12,1.3,.32,.15),c,0,-.35,-.46,h);[-1,1].forEach(s=>mesh(rbox(.2,1,.3,.09),c,s*.55,-.15,-.1,h));}
 if(style===3)mesh(sph(.36),c,0,.78,-.15,h);return h;}
function nameTag(n){const t=tex(384,84,(x,w,h)=>{x.fillStyle='rgba(27,35,80,.8)';rr(x,4,8,w-8,h-16,32);x.fill();x.fillStyle='#fff';x.font='600 44px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(n,w/2,h/2+2);});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false}));s.scale.set(2.7,.59,1);s.position.y=3.75;return s;}
function makeAvatar(o){ // o = {color,skin,hair,hairc,hat,name}
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);const u=g.userData={b,o:Object.assign({},o),legs:[],arms:[],sq:0,blink:2};
 const dark=0x2d3561;
 [-1,1].forEach(s=>{const l=new THREE.Group();l.position.set(s*.25,.82,0);mesh(rbox(.4,.72,.44,.13),dark,0,-.32,0,l);mesh(rbox(.44,.26,.62,.11),0xffffff,0,-.68,.07,l);b.add(l);u.legs.push(l);
  const a=new THREE.Group();a.position.set(s*.62,1.66,0);mesh(rbox(.32,.5,.36,.13),o.color,0,-.18,0,a);mesh(rbox(.29,.48,.31,.13),o.skin,0,-.55,0,a);b.add(a);u.arms.push(a);});
 mesh(rbox(1,.98,.62,.2),o.color,0,1.3,0,b);mesh(rbox(.62,.4,.06,.03),0xffffff,0,1.38,.31,b,false);const st=mesh(G('star',()=>new THREE.OctahedronGeometry(.14)),0xffc21a,0,1.38,.35,b,false);st.scale.z=.4;
 const h=new THREE.Group();h.position.y=2.32;b.add(h);u.head=h;mesh(rbox(1.08,1,.98,.3),o.skin,0,0,0,h);
 u.face=new THREE.Mesh(G('face',()=>new THREE.PlaneGeometry(.86,.86)),new THREE.MeshBasicMaterial({map:faceTex('smile'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));u.face.position.set(0,-.02,.497);h.add(u.face);
 h.add(makeHair(o.hair,o.hairc));const hat=makeHat(o.hat);hat.position.y=o.hair===1?.62:.56;if(o.hat==='headset')hat.position.y=.5;h.add(hat);
 if(o.armor&&o.armor!=='none'){const a=makeArmor(o.armor);a.position.y=1.33;b.add(a);}if(o.blaster&&o.blaster!=='none'){const w=makeBlaster(o.blaster);w.position.set(0,-.78,.25);u.arms[1].add(w);}
 if(o.name)g.add(nameTag(o.name));return g;}
function animAvatar(g,t,dt,sp,air,vy){const u=g.userData,k=clamp(sp/CFG.speed,0,1.3),w=t*13;
 if(air){u.legs[0].rotation.x=-.7;u.legs[1].rotation.x=.5;u.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=(i?1:-1)*(vy>0?2.5:1.9);});}
 else{const s=Math.sin(w)*.95*k;u.legs[0].rotation.x=s;u.legs[1].rotation.x=-s;u.arms.forEach((a,i)=>{a.rotation.x=(i?1:-1)*s*.9;a.rotation.z=(i?1:-1)*(.1+(k<.1?Math.sin(t*2.2)*.04:0));});}
 u.b.position.y=(u.lift||0)+(air?0:Math.abs(Math.sin(w))*.13*k+(k<.1?Math.sin(t*2.2)*.02:0));u.b.rotation.x=air?0:k*.13;
 u.sq+=(0-u.sq)*Math.min(1,dt*10);u.b.scale.set(1+u.sq*.35,1-u.sq*.35,1+u.sq*.35);
 u.head.rotation.z=k<.1?Math.sin(t*1.3)*.05:0;if(u.dance)animDance(g,dt,sp);
 u.blink-=dt;if(u.blink<0)u.blink=2+Math.random()*3;const f=u.happy>0?'happy':u.blink<.12?'blink':'smile';if(u.happy>0)u.happy-=dt;if(u.fk!==f){u.fk=f;u.face.material.map=faceTex(f);}
}
function makePet(id){const p=PETS[id],g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData={b,wings:[]};const c=p.glow?M(p.c,{glow:.22}):M(p.c),c2=M(p.c2);
 mesh(p.box?rbox(.9,.8,.8,.17):sph(.5),c,0,.55,0,b).scale.set(1,.94,.95);const be=mesh(p.box?rbox(.6,.4,.1,.05):sph(.36),c2,0,p.box?.6:.42,p.box?.4:.21,b);if(!p.box)be.scale.set(1,.85,.9);
 [-1,1].forEach(s=>{mesh(sph(.105,10),0x17162a,s*.2,.68,.415,b,false).scale.set(.85,1.15,.6);mesh(sph(.036,8),M(0xffffff,{glow:.8}),s*.2+.03,.73,.475,b,false);
  mesh(sph(.13,10),p.claw?c:c2,s*.24,.07,.12,b).scale.set(1,.6,1.3);
  if(p.ear==='long'){const e=mesh(rbox(.2,.62,.14,.07),c,s*.2,1.25,0,b);e.rotation.z=-s*.16;mesh(rbox(.1,.42,.05,.02),c2,s*.2,1.25,.07,b,false).rotation.z=-s*.16;}
  if(p.ear==='tri'){mesh(cone(.18,.36,4),c,s*.29,1.05,0,b).rotation.z=-s*.3;}
  if(p.ear==='tuft'){mesh(cone(.1,.32,6),c2,s*.27,1.05,0,b).rotation.z=-s*.55;}
  if(p.ear==='ant'){mesh(cyl(.025,.025,.3,6),0x2b2b45,s*.18,1.12,0,b);mesh(sph(.09,10),M(p.c2,{glow:.6}),s*.18,1.3,0,b,false);}
  if(p.horn==='antler'){const h=mesh(cyl(.04,.05,.5,6),0xfff3b8,s*.2,1.2,0,b);h.rotation.z=-s*.45;mesh(cyl(.03,.035,.28,6),0xfff3b8,s*.4,1.3,0,b).rotation.z=s*.3;}
  if(p.horn==='two')mesh(cone(.08,.36,8),0xffc21a,s*.2,1.12,-.05,b).rotation.z=-s*.3;
  if(p.wing){const w=new THREE.Group();w.position.set(s*.44,p.wing>1?.62:.5,-.05);const q=mesh(sph(.34,12),p.wing>1?c2:c,s*.24*p.wing,.05,0,w);q.scale.set(p.wing>1?1.25:.9,p.wing>1?.75:.42,.2);q.rotation.z=s*(p.wing>1?.5:-.85);b.add(w);w.userData.s=s;g.userData.wings.push(w);}
  if(p.claw){mesh(sph(.2,12),c,s*.68,.6,.2,b);mesh(sph(.1,8),c2,s*.72,.78,.26,b);}});
 if(p.horn==='uni')mesh(cone(.09,.62,10),0xfff3b8,0,1.2,.22,b).rotation.x=.45;
 if(p.beak)mesh(cone(.1,.24,8),0xffab00,0,.56,.55,b).rotation.x=Math.PI/2;
 if(p.tail==='puff')mesh(sph(.17,10),c2,0,.4,-.5,b);if(p.tail==='big'){const t=mesh(sph(.24,12),c,0,.62,-.62,b);t.scale.set(.8,.8,1.5);t.rotation.x=.6;mesh(sph(.15,10),c2,0,.86,-.88,b);}
 if(p.tail==='fin'){const t=mesh(sph(.24,12),c,0,.5,-.62,b);t.scale.set(1.7,.25,.8);}
 if(p.glow){const h=halo(p.glow,2.4,.4);h.position.y=.6;b.add(h);}if(PETX[id])PETX[id](b);if(p.r>3){const o=new THREE.Group();o.position.y=.6;for(let i=0;i<6;i++)mesh(octaG(),M([0xffe27a,0xffffff,p.glow][i%3],{glow:1}),Math.cos(i*1.047)*1.15,Math.sin(i*2.1)*.35,Math.sin(i*1.047)*1.15,o,false).scale.setScalar(.075);b.add(o);g.userData.orb=o;g.scale.setScalar(1.2);}return g;}
function animPet(g,t,mv){const u=g.userData;if(u.orb)u.orb.rotation.y=t*1.6;u.b.position.y=Math.abs(Math.sin(t*(mv?9:3)))*(mv?.32:.08);u.b.rotation.z=mv?Math.sin(t*9)*.1:0;u.wings.forEach(w=>w.rotation.z=w.userData.s*Math.sin(t*(mv?16:5))*.45);}
