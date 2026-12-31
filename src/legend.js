
/* ---------- 1B. MORE PETS, PET POWERS AND MYTHICAL PETS (v11) ---------- */
RARITY.push('Mythical');
Object.assign(PETS,{
 moka:{n:'Moka the Shadow Cat',r:3,b:1.2,c:0x2b1446,c2:0xb06bff,ear:'tri',tail:'big',glow:0xff4fd8,st:'Finish Story Chapter 3'},
 luma:{n:'Luma the Star',r:3,b:.9,c:0xffe27a,c2:0xffffff,ear:'ant',tail:'puff',glow:0xffd23f,st:'Finish Story Chapter 1'},
 babynom:{n:'Baby Nom',r:3,b:1,c:0xb06bff,c2:0xe3ccff,ear:'tri',tail:'puff',glow:0xff9de0,st:'Finish Story Chapter 2'},
 astropup:{n:'Astro Pup',r:2,b:.8,c:0xf4f6ff,c2:0xffb36a,ear:'tuft',tail:'puff',st:'Star Road level 15'},
 starwhale:{n:'Star Whale',r:3,b:1.2,c:0x2a4fc0,c2:0x9be7ff,tail:'fin',wing:1,glow:0x5fe0ff,st:'Star Road level 30'},
 trike:{n:'Tiny Trike',r:0,b:.45,c:0x5fb86a,c2:0xffe0a8,horn:'uni',tail:'big'},
 raptor:{n:'Raptor Kid',r:1,b:.55,c:0x2fa8a0,c2:0xfff0b8,ear:'tuft',tail:'big'},
 bronto:{n:'Bronto Baby',r:2,b:.75,c:0x7a8ff0,c2:0xdfe6ff,tail:'big'},
 rex:{n:'Rex Junior',r:3,b:1.1,c:0xe5503a,c2:0xffe0a8,horn:'two',tail:'big',glow:0xff7a4a},
 cloudy:{n:'Cloud Sheep',r:0,b:.6,c:0xffe6d2,c2:0xffffff,ear:'tuft'},
 moonwolf:{n:'Moon Wolf',r:1,b:.75,c:0x5b6aa8,c2:0xe4ebff,ear:'tri',tail:'big'},
 griffin:{n:'Griffin',r:2,b:.95,c:0xd9a441,c2:0xffffff,ear:'tri',wing:2,beak:1,tail:'big'},
 skydragon:{n:'Sky Dragon',r:3,b:1.3,c:0x3fb8ff,c2:0xffffff,horn:'two',wing:2,tail:'big',glow:0x8fe4ff},
 garuda:{n:'King Garuda',r:4,b:1.5,c:0xffb81f,c2:0xe5294b,wing:2,beak:1,ear:'tuft',tail:'big',glow:0xffc21a},
 kirin:{n:'Rainbow Kirin',r:4,b:1.5,c:0xffffff,c2:0xffd9f2,horn:'antler',tail:'big',ear:'tri',glow:0xff9df0},
 titan:{n:'Titan Golem',r:4,b:1.5,c:0x6b7390,c2:0x3a4060,box:1,glow:0x5fe0ff},
 moonking:{n:'Moon Rabbit King',r:4,b:1.5,c:0xdfe4ff,c2:0xb8a8ff,ear:'long',tail:'puff',glow:0xc9c2ff},
 nagaking:{n:'Naga King',r:4,b:1.5,c:0x12a36b,c2:0xffd23f,horn:'two',tail:'big',glow:0x3dffb0},
 chrono:{n:'Time Owl',r:4,b:1.5,c:0x4a2fa8,c2:0xffe9a0,ear:'tuft',wing:1,beak:1,glow:0xb08bff},
 goldcat:{n:'Lucky Gold Cat',r:4,b:1.5,c:0xffc933,c2:0xfff6d0,ear:'tri',tail:'big',glow:0xffd23f}});
EGGS.push({n:'Dino Egg',cost:8000,c:0x5fb86a,c2:0xffe0a8,pets:['trike','raptor','bronto','rex']},{n:'Sky Egg',cost:20000,c:0x8fd8ff,c2:0xffffff,pets:['cloudy','moonwolf','griffin','skydragon']});
// what each pet can do: kind of power for every pet. The number depends on how rare the pet is.
const PV={jump:[.05,.08,.12,.16],speed:[.05,.08,.11,.15],power:[.08,.12,.18,.25],heart:[1,1,1,2],magnet:[1.5,2.5,3.5,5],green:[.08,.12,.18,.25],luck:[.1,.15,.25,.4],xp:[.1,.15,.25,.35],time:[1,1.5,2,3],bubble:[1,1,1,1],glide:[1,1,1,1]};
const PMAX={jump:.45,speed:.45,power:.95,heart:5,magnet:8,green:.6,luck:1,xp:.8,time:8}; // three pets together can not go over this
const PPOW='jump:bunny,raptor,sugar,krakling,merak|speed:fox,crab,harimau,moonwolf,eaglet,rex,barong|power:bolt,phoenix,muddle,magmini,trike,naga|heart:gummy,snowy,beruang,yeti,bronto,mummy|magnet:deer,narwhal,cuppy,blob,ketu|green:kancil,pearl,spidey,cloudy|luck:comet,candyuni,sparkle,cosmo|xp:owl,penguin,griffin|time:ticktock|bubble:voidling|glide:enggang,skydragon';
PPOW.split('|').forEach(s=>{const [k,L]=s.split(':');L.split(',').forEach(id=>{PETS[id].k=[[k,PV[k][PETS[id].r]]];});});
Object.assign(PETS.luma,{k:[['cool',.3],['magnet',3]]});PETS.moka.k=[['cool',.4],['luck',.3]];PETS.babynom.k=[['power',.25],['heart',1]];PETS.astropup.k=[['moon',1]];PETS.starwhale.k=[['xp',.3],['time',3]];Object.assign(PETS.garuda,{k:[['triple',1],['glide',1],['speed',.15]]});PETS.kirin.k=[['rain',1],['xp',.4]];PETS.titan.k=[['power',.45],['heart',2]];PETS.moonking.k=[['moon',1],['magnet',5]];PETS.nagaking.k=[['luck',.6],['bubble',1],['power',.2]];PETS.chrono.k=[['time',5],['green',.4]];PETS.goldcat.k=[['gift',1],['magnet',4],['rain',1]];
const pc=v=>Math.round(v*100)+'%';
const PTXT={jump:v=>'Jump '+pc(v)+' higher',speed:v=>'Walk '+pc(v)+' faster',power:v=>pc(v)+' more boss power',heart:v=>'+'+v+' heart'+(v>1?'s':'')+' in boss fights',magnet:()=>'Pulls gold coins to you',green:v=>'Plants grow '+pc(v)+' faster',luck:v=>pc(v)+' better chance of rare pets',xp:v=>'Level up '+pc(v)+' faster',time:v=>'+'+v+' seconds for final powers',bubble:()=>'Start boss fights with a shield',glide:()=>'Glide: fall slowly',triple:()=>'Triple jump',moon:()=>'Moon jumps: float high',rain:()=>'Coin rain every 5 right answers in a row',gift:()=>'Home gifts are doubled'};
const petTxt=id=>(PETS[id].k||[]).map(q=>PTXT[q[0]](q[1])).join('<br>');
// add up one power from the pets that follow you
const pow=k=>{let t=0;for(const id of S.eq)for(const q of PETS[id].k||[])if(q[0]===k)t+=q[1];t+=extraPow(k);return (PMAX[k]?Math.min(PMAX[k],t):t)+buffPow(k)+needPow(k);}; // needs.js: energy; items and timed effects: see skills.js
const oddsNow=lucky=>{const w=(lucky?LUCKY:ODDS).slice(),l=1+pow('luck');w[2]*=l;w[3]*=l;const s=w.reduce((a,b)=>a+b,0);return w.map(v=>v/s*100);};
// MYTHICAL pets are never for sale. Each one is earned in a different way. [pet, what to do, progress, goal]
const NAGA=80,MYTH=[['garuda','Answer 500 questions right',()=>S.tot.r,500],['kirin','Get 20 right answers in a row, first try',()=>S.tot.cb,20],['titan','Beat all 10 bosses on Nightmare',()=>S.med.filter(v=>v>2).length,10],
 ['moonking','Finish the Lost Temple 20 times',()=>S.temple,20],['chrono','Play on 15 different days',()=>S.tot.d,15],['goldcat','Make your home 5 stars',()=>cosyStars(S.home),5],['nagaking','Hidden in every egg: 1 in 100. Sure to come by egg '+NAGA,()=>S.tot.h,NAGA]];
let mythT=0;
function stepMyth(dt){mythT-=dt;if(mythT>0)return;mythT=1;if(S.mode!=='solo'&&S.mode!=='student')return;if(S.tot.ds!==today()){S.tot.ds=today();S.tot.d++;save();}
 if(busy()||raid||run||cine||dun||orbC)return;const q=MYTH.find(m=>m[0]!=='nagaking'&&!S.pets[m[0]]&&m[2]()>=m[3]);if(q){giveFx(q[0]);mythWin(q[0],'You did it: '+q[1].toLowerCase()+'!');}}
function mythWin(id,why){const p=PETS[id];if(!S.eq.includes(id)){if(S.eq.length>=3)S.eq.pop();S.eq.push(id);syncPets();save();}SND.win();setTimeout(()=>SND.lvl(),500);shakeCam(.6);for(let i=0;i<5;i++)setTimeout(()=>burst(me.position.x+(Math.random()-.5)*6,me.position.y+3+Math.random()*3,me.position.z+(Math.random()-.5)*6,PARTY,60,12),i*300);
 openModal('🌟 MYTHICAL PET!','#b45309');$('mBody').innerHTML=`<div class="myth"><img alt="" src="${picture('pet',id)}" style="width:230px"><div class="q">${p.n}</div><p>${esc(why)}</p><p class="pw">${petTxt(id)}<br>${skTxt(id)}<br>+${pc(p.b)} coins</p></div><button class="big green" id="ok">Amazing!</button>`;$('ok').onclick=closeModal;freePics();}
// special looks
const octaG=()=>G('octa',()=>new THREE.OctahedronGeometry(1)),crownOn=(b,y,c)=>{mesh(cyl(.24,.22,.12,16),M(c||0xffd23f,{glow:.4}),0,y,0,b);for(let i=0;i<5;i++)mesh(cone(.05,.18,4),M(c||0xffd23f,{glow:.4}),Math.cos(i*1.257)*.2,y+.13,Math.sin(i*1.257)*.2,b);};
Object.assign(PETX,{
 moka(b){[-1,1].forEach(s=>mesh(sph(.07,8),M(0xffe27a,{glow:1}),s*.17,.88,.42,b,false));for(let i=0;i<5;i++)mesh(octaG(),M(0xb06bff,{glow:.9}),Math.cos(i*1.257)*.72,.4+i*.14,Math.sin(i*1.257)*.6,b,false).scale.setScalar(.055);},
 babynom(b){mesh(sph(.2,12),0x4a1030,0,.36,.44,b,false).scale.set(1.3,.6,.4);[-1,1].forEach(s=>mesh(cone(.04,.1,5),0xffffff,s*.11,.41,.5,b,false).rotation.x=Math.PI);},
 astropup(b){const m=mesh(sph(.62,20),new THREE.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:.25,depthWrite:false}),0,.8,.08,b,false);mesh(tor(.42,.07),0xffb300,0,.42,.05,b).rotation.x=Math.PI/2;mesh(rbox(.5,.45,.22,.08),0xdfe5f5,0,.6,-.5,b);},
 starwhale(b){for(let i=0;i<9;i++)mesh(octaG(),M(0xffffff,{glow:1}),Math.cos(i*2.3)*.48,.55+Math.sin(i*1.7)*.35,Math.sin(i*2.3)*.45,b,false).scale.setScalar(.05);mesh(cyl(.03,.05,.3,6),M(0x9be7ff,{glow:.5}),0,1.25,0,b,false);[-1,1].forEach(s=>mesh(sph(.1,8),M(0x9be7ff,{glow:.5}),s*.12,1.42,0,b,false));},
 luma(b){for(let i=0;i<5;i++){const a=i/5*TAU,c=mesh(cone(.2,.55,4),M(0xffe27a,{glow:.6}),Math.sin(a)*.5,.72+Math.cos(a)*.5,-.12,b,false);c.rotation.z=-a;c.scale.z=.4;}},
 trike(b){const f=mesh(sph(.52,18),0xffa64d,0,.86,-.12,b);f.scale.set(1.15,.95,.2);f.rotation.x=-.35;[-1,1].forEach(s=>mesh(cone(.07,.42,8),0xfff3d6,s*.24,1.1,.3,b).rotation.x=.7);},
 raptor(b){for(let i=0;i<4;i++)mesh(cone(.09,.26,4),0xff7a3a,0,1.12-i*.16,-.1-i*.17,b).rotation.x=-.5-i*.25;},
 bronto(b){mesh(cyl(.17,.24,.5,12),0x7a8ff0,0,1.1,.12,b);mesh(sph(.25,16),0x7a8ff0,0,1.42,.22,b);[-1,1].forEach(s=>mesh(sph(.06,8),0x17162a,s*.12,1.48,.41,b,false));for(let i=0;i<3;i++)mesh(sph(.1,8),0xb8c4ff,[.3,-.32,.1][i],.9,-.2-i*.08,b,false);},
 rex(b){mesh(rbox(.5,.2,.35,.08),0xe5503a,0,.5,.46,b);for(let i=0;i<4;i++)mesh(cone(.04,.1,4),0xffffff,-.15+i*.1,.42,.62,b,false).rotation.x=Math.PI;for(let i=0;i<4;i++)mesh(cone(.1,.24,4),0xffc21a,0,1.1-i*.17,-.12-i*.16,b).rotation.x=-.5-i*.2;},
 cloudy(b){for(let i=0;i<11;i++){const a=i/11*TAU;mesh(sph(.24,10),0xffffff,Math.cos(a)*.42,.62+(i%3)*.16,Math.sin(a)*.42-.12,b);}mesh(sph(.3,12),0xffffff,0,1.08,-.08,b);},
 moonwolf(b){const m=mesh(tor(.15,.05,4),M(0xfff3a8,{glow:1}),0,.98,.36,b,false);m.rotation.z=2.2;[[-.3,.95],[.32,.9],[0,1.2]].forEach(q=>mesh(sph(.04,6),M(0xffffff,{glow:1}),q[0],q[1],.2,b,false));},
 griffin(b){for(let i=0;i<8;i++){const a=i/8*TAU;mesh(sph(.16,8),0xffffff,Math.cos(a)*.42,.72+Math.sin(a)*.36,.1,b);}},
 skydragon(b){for(let i=0;i<5;i++)mesh(sph(.12,8),0xffffff,Math.sin(i*2)*.3,1.05-i*.12,-.2-i*.12,b);[-1,1].forEach(s=>{const w=mesh(cyl(.015,.03,.5,5),0xffffff,s*.35,.62,.5,b,false);w.rotation.z=s*1.2;});},
 garuda(b){crownOn(b,1.14);[-1,1].forEach(s=>{for(let i=0;i<4;i++){const f=mesh(sph(.2,10),[0xe5294b,0xffc21a,0xff7a1a,0xffe27a][i],s*(.62+i*.2),.75+i*.17,-.16,b);f.scale.set(.5,1.7,.22);f.rotation.z=-s*(.7+i*.2);}});for(let i=0;i<3;i++)mesh(cone(.1,.6,4),[0xe5294b,0xffc21a,0xe5294b][i],(i-1)*.22,.5,-.75,b).rotation.x=-1.9;},
 kirin(b){[0xff4f6d,0xffb300,0x1fc97a,0x1e9bff,0xa855f7].forEach((c,i)=>{mesh(sph(.2,10),M(c,{glow:.3}),0,1.12-i*.14,-.16-i*.12,b);mesh(sph(.11,8),M(c,{glow:.5}),(i-2)*.13,.9+(i%2)*.1,-.92,b);});mesh(cone(.07,.5,10),M(0xffe27a,{glow:.8}),0,1.22,.26,b).rotation.x=.4;},
 titan(b){[-1,1].forEach(s=>{mesh(rbox(.38,.38,.42,.1),0x8a93b8,s*.62,.85,0,b);mesh(rbox(.26,.4,.3,.08),0x6b7390,s*.68,.42,.05,b);mesh(octaG(),M(0x5fe0ff,{glow:1}),s*.62,1.14,0,b,false).scale.set(.09,.2,.09);});mesh(octaG(),M(0x5fe0ff,{glow:1}),0,.42,.46,b,false).scale.set(.13,.17,.07);mesh(rbox(.95,.14,.2,.05),0x8a93b8,0,.9,.36,b);[[-.3,1.02],[.28,1.05]].forEach(q=>mesh(octaG(),M(0x5fe0ff,{glow:1}),q[0],q[1],-.15,b,false).scale.set(.07,.16,.07));},
 moonking(b){crownOn(b,1.06,0xc9b8ff);const m=mesh(tor(.62,.09,4.1),M(0xfff3a8,{glow:.9}),0,.75,-.45,b,false);m.rotation.z=1.1;for(let i=0;i<5;i++)mesh(octaG(),M(0xffffff,{glow:1}),Math.cos(i*1.3)*.85,.5+i*.2,-.4,b,false).scale.setScalar(.05);},
 nagaking(b){for(let i=0;i<3;i++)mesh(tor(.52-i*.1,.15),i%2?0xffd23f:0x12a36b,0,.12+i*.1,-.05,b).rotation.x=Math.PI/2;crownOn(b,1.2);const h=mesh(sph(.6,18),0x0f8757,0,.85,-.2,b);h.scale.set(1.25,1,.18);for(let i=0;i<5;i++)mesh(sph(.08,8),M(0xffd23f,{glow:.5}),(i-2)*.24,1.1-Math.abs(i-2)*.14,-.07,b,false);mesh(octaG(),M(0xff4f6d,{glow:1}),0,.98,.42,b,false).scale.set(.08,.11,.05);},
 chrono(b){const f=mesh(cyl(.31,.31,.05,28),0xffffff,0,.42,.45,b,false);f.rotation.x=Math.PI/2-.15;mesh(tor(.31,.045),M(0xffc21a,{glow:.4}),0,.42,.48,b,false).rotation.x=-.15;mesh(rbox(.035,.2,.02,.01),0x23233a,0,.5,.5,b,false);mesh(rbox(.15,.035,.02,.01),0x23233a,.06,.42,.5,b,false);const r=mesh(tor(.85,.035),M(0xb08bff,{glow:1}),0,.7,0,b,false);r.rotation.set(1.571,.12,0);r.position.y=1.12;r.scale.setScalar(.72);},
 goldcat(b){mesh(tor(.36,.06),0xe5294b,0,.36,.04,b).rotation.x=Math.PI/2;mesh(sph(.1,10),M(0xffe27a,{glow:.5}),0,.3,.46,b);const a=mesh(sph(.16,10),0xffc933,.52,.95,.12,b);a.scale.set(.8,1.7,.8);const o=mesh(cyl(.24,.24,.06,20),M(0xffe27a,{glow:.6}),-.42,.25,.5,b);o.rotation.x=1.3;}});
// a few new hats and trails
HATS.push(['viking','Viking helmet',3500],['frog','Frog hat',5000],['bee','Bee hat',8000],['mush','Mushroom hat',12000],['unihat','Unicorn hat',30000],['sun','Sun crown',60000],['starhat','Star Keeper hat',0,'story'],['moonhat','Moon hat',0,'story'],['lightcrown','Crown of Light',0,'story'],['rockethat','Rocket hat',0,'road'],['wisehat','Crown of Wisdom',0,'road']);
TRAILS.push(['cometr','Comet',-1,[0x5fe0ff,0xffffff,0xff9a2a]],['stardust','Stardust',-1,[0xffe27a,0xffffff,0xb06bff]],['love','Hearts',5000,[0xff4f8a,0xffb3cf]],['aurora','Northern lights',25000,[0x3dffb0,0x5fe0ff,0xb06bff]],['sunbeam','Sunbeam',60000,[0xffffff,0xffe27a,0xff9a2a]]);
Object.assign(HATX,{
 lightcrown(h){mesh(cyl(.52,.48,.24,24),M(0xffe27a,{glow:.6}),0,.02,0,h);for(let i=0;i<6;i++){const a=i/6*TAU,z=i%2?.4:.62;mesh(cone(.13,z,4),M(i%2?0xffffff:0xffc21a,{glow:.8}),Math.cos(a)*.46,.14+z/2,Math.sin(a)*.46,h,false);mesh(sph(.08,8),M([0xff4f6d,0x1e9bff,0x1fc97a][i%3],{glow:.8}),Math.cos(a)*.52,.02,Math.sin(a)*.52,h,false);}const q=halo(0xfff3a8,3.4,.6);q.position.y=.4;h.add(q);},
 moonhat(h){const m=mesh(tor(.55,.17,4.2),M(0xfff3a8,{glow:.7}),0,.55,0,h);m.rotation.z=2.2;mesh(cyl(.52,.56,.16,24),0x5b34c9,0,-.06,0,h);mesh(sph(.12,10),M(0xffffff,{glow:1}),.1,.6,0,h,false);},
 rockethat(h){mesh(cyl(.34,.42,.8,18),0xf4f6ff,0,.35,0,h);mesh(cone(.36,.55,18),0xe5294b,0,1,0,h);mesh(sph(.16,12),M(0x5fe0ff,{glow:.5}),0,.45,.34,h,false);for(let i=0;i<3;i++){const a=i/3*TAU;mesh(rbox(.09,.45,.36,.04),0xe5294b,Math.cos(a)*.48,.1,Math.sin(a)*.48,h).rotation.y=-a+1.57;}},
 wisehat(h){crownOn(h,0,0xffc21a);h.children.forEach(c=>{c.scale.multiplyScalar(2.3);c.position.multiplyScalar(2.3);});mesh(octaG(),M(0x5fe0ff,{glow:1}),0,.42,.52,h,false).scale.set(.14,.22,.1);const q=halo(0xffc21a,3,.5);q.position.y=.5;h.add(q);},
 starhat(h){mesh(cyl(.72,.72,.08,26),0x2b3a9a,0,-.06,0,h);mesh(cyl(.42,.5,.5,24),0x2b3a9a,0,.2,0,h);mesh(tor(.5,.06),M(0xffc21a,{glow:.4}),0,.02,0,h).rotation.x=Math.PI/2;for(let i=0;i<5;i++){const a=i/5*TAU,c=mesh(cone(.09,.24,4),M(0xffe27a,{glow:.9}),Math.sin(a)*.2,.62+Math.cos(a)*.2,.36,h,false);c.rotation.z=-a;c.scale.z=.5;}const q=halo(0xffe27a,2.2,.5);q.position.set(0,.62,.4);h.add(q);},
 viking(h){mesh(sph(.57,20),0x9aa4bd,0,-.02,0,h).scale.y=.75;mesh(cyl(.59,.59,.12,24),0xc98a4b,0,-.02,0,h);[-1,1].forEach(s=>{mesh(cone(.15,.55,10),0xfff3d6,s*.68,.3,0,h).rotation.z=-s*.55;mesh(sph(.16,10),0xfff3d6,s*.58,.08,0,h);});},
 frog(h){mesh(sph(.59,20),0x4fc25a,0,-.05,0,h).scale.y=.7;[-1,1].forEach(s=>{mesh(sph(.2,14),0x4fc25a,s*.3,.38,.15,h);mesh(sph(.13,12),0xffffff,s*.3,.42,.27,h);mesh(sph(.07,8),0x17162a,s*.3,.43,.38,h,false);});},
 bee(h){[0xffc21a,0x23233a,0xffc21a,0x23233a].forEach((c,i)=>mesh(cyl(.5-i*.09,.58-i*.09,.15,22),c,0,-.08+i*.14,0,h));[-1,1].forEach(s=>{mesh(cyl(.02,.02,.35,5),0x23233a,s*.15,.58,.05,h).rotation.z=-s*.4;mesh(sph(.08,8),0xffc21a,s*.23,.75,.05,h);const w=mesh(sph(.24,12),0xdff4ff,s*.55,.25,-.2,h);w.scale.set(1,.7,.15);w.rotation.z=s*.5;});},
 mush(h){mesh(sph(.85,24),0xe5294b,0,.02,0,h).scale.y=.6;[[0,.1],[.5,.3],[-.5,.25],[.2,-.5],[-.35,-.35],[.05,.62]].forEach(q=>mesh(sph(.16,10),0xffffff,q[0],.02+.52*Math.sqrt(1-(q[0]*q[0]+q[1]*q[1])/.73),q[1],h).scale.y=.6);},
 unihat(h){mesh(tor(.55,.07),0xff9df0,0,-.08,0,h).rotation.x=Math.PI/2;mesh(cone(.13,.85,12),M(0xffe27a,{glow:.5}),0,.38,.32,h).rotation.x=.3;[0xff4f6d,0xffb300,0x1fc97a,0x1e9bff,0xa855f7].forEach((c,i)=>mesh(sph(.17,10),c,0,.42-i*.17,-.25-i*.1,h));},
 sun(h){mesh(cyl(.5,.54,.22,24),M(0xffc21a,{glow:.4}),0,0,0,h);for(let i=0;i<10;i++){const a=i/10*TAU,m=mesh(cone(.09,.5,4),M(i%2?0xff9a2a:0xffe27a,{glow:.8}),Math.cos(a)*.54,.28,Math.sin(a)*.54,h);m.rotation.set(Math.sin(a)*.4,0,-Math.cos(a)*.4);}const q=halo(0xffc21a,3,.5);q.position.y=.3;h.add(q);}});
