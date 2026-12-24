
/* ---------- 15N. PET POWERS AND ITEM FUNCTIONS (v13): every pet has its own power button, and items do something ---------- */
// ----- TIMED EFFECTS (buffs): a bonus that lasts for some seconds. pow() in legend.js adds them to the other bonuses. -----
const buffs={};
function addBuff(k,v,sec,e){const b=buffs[k];buffs[k]=b&&b.t>0&&b.v>v?{v:b.v,t:Math.max(b.t,sec),e:b.e}:{v,t:sec,e:e||'✨'};}
// ----- WHAT HATS, TRAILS, RIDES AND ARMOUR DO: [kind of bonus, how much] -----
const HP={cap:['speed',.03],ears:['jump',.04],headset:['cool',.1],wizard:['xp',.08],halo:['glide',1],tophat:['coin',.05],crown:['coin',.08],chef:['sell',.15],pirate:['chest',.5],ninja:['speed',.06],shark:['power',.08],astro:['moon',1],flower:['green',.12],dragonh:['power',.12],galaxy:['luck',.3],
 viking:['heart',1],frog:['jump',.1],bee:['sell',.3],mush:['green',.2],unihat:['luck',.4],sun:['coin',.2],santa:['quest',.2],antlers:['speed',.08],party:['xp',.12],firecrown:['power',.1],lantern:['magnet',2],lionhat:['kick',.6],songkok:['cool',.15],ketupat:['sell',.2],jalur:['kick',.4],tanjak:['heart',1],diya:['time',1.5],peacock:['quest',.3],starhat:['cool',.35],moonhat:['magnet',4],lightcrown:['coin',.35],rockethat:['jump',.18],wisehat:['xp',.35]};
const TP={spark:['magnet',1],leaf:['green',.08],fire:['power',.08],rainbow:['xp',.08],ice:['glide',1],toxic:['jump',.06],gold:['coin',.1],galaxy:['luck',.25],love:['heart',1],aurora:['time',1.5],sunbeam:['cool',.25],cometr:['chest',.6],stardust:['xp',.2]};
const RP={scooter:['kick',.4],hover:['jump',.25],cloud:['magnet',1.5],dragon:['xp',.1],car:['kick',1.2],ufo:['magnet',6],phoenixr:['moon',1]}; // only while riding
const AP={leather:['speed',.05],iron:['safe',1],crystal:['bubble',1],dragon:['lava',1]};
const extraPow=k=>{let t=0;for(const q of [HP[S.hat],TP[S.trail],AP[S.armor],riding&&RP[S.ride]])if(q&&q[0]===k)t+=q[1];if(area&&area.m&&area.m[k])t+=area.m[k];return t;},buffPow=k=>buffs[k]&&buffs[k].t>0?buffs[k].v:0;
Object.assign(PTXT,{coin:v=>'+'+pc(v)+' coins',cool:v=>'Pet powers recharge '+pc(v)+' faster',sell:v=>'Plants sell for '+pc(v)+' more',chest:v=>pc(v)+' more coins from chests',quest:v=>'Quest prizes +'+pc(v),kick:v=>'Kick the football '+pc(v)+' harder',safe:()=>'Safe for longer after a hit',lava:()=>'Hot lava cannot hurt you'});
const fnTxt=q=>q?PTXT[q[0]](q[1]):'';
const GUNTXT={bubble:'Every 5th shot gives you a shield',fire:'Every 3rd shot burns: 1 extra hit',ice:'Every 3rd shot freezes the boss for 3 seconds',thunder:'Every shot zaps all boss helpers',galaxy:'Every 4th shot weakens the final power'};
const itemTxt=(tab,id)=>tab==='hat'?fnTxt(HP[id]):tab==='trail'?fnTxt(TP[id]):tab==='ride'?fnTxt(RP[id]):tab==='armor'?fnTxt(AP[id]):tab==='blaster'?GUNTXT[id]||'':'';
// called after every shot in a boss fight
function gunFx(r){const n=r.gn=(r.gn||0)+1,g=S.blaster,at=()=>[BB.x,7,BB.z];
 if(g==='bubble'&&n%5===0&&!r.bubble){r.bubble=true;SFX.bubble();pop('SHIELD!','#9be7ff');}
 if(g==='fire'&&n%3===0){pop('BURN!','#ff8a3a');setTimeout(()=>{if(raid===r&&r.on&&!r.sig&&r.shield<=0)hitsNow.push({b:new THREE.Group(),n:1,big:false,c:0xff6a1a});},900);}
 if(g==='ice'&&n%3===0){r.at+=3;pop('FROZEN!','#bfeaff');burst(...at(),[0xbfeaff,0xffffff],50,11);}
 if(g==='thunder'&&r.mins.length){r.mins.forEach(m=>{burst(m.g.position.x,1,m.g.position.z,[0xffe45c,0xffffff],20,8);drop(m.g);});r.mins=[];SFX.squash();}
 if(g==='galaxy'&&n%4===0){r.ch=Math.max(0,r.ch-.2);r.extra+=1;pop('FINAL POWER DOWN!','#c9a0ff');}
 if(r.dbl>0){r.dbl--;pop('DOUBLE!','#ffe45c');hitsNow.push({b:new THREE.Group(),n:Math.max(1,Math.round(r.gun[3])),big:true,c:0xffe45c});}}
// ----- PET POWERS. Each one has a part for the world (W) and a part for boss fights (B). q = the pet's rarity (0 to 4). Rarer is stronger. -----
const inTower=()=>{if(tw.cp){toast('Not in the Sky Tower!');return true;}return false;};
const fwd=()=>[Math.sin(me.rotation.y),Math.cos(me.rotation.y)];
const W={ // [text, what it does. It returns false when it can not be used now]
 dash:[q=>'Zoom forward',q=>{if(inTower())return false;const [x,z]=fwd();P.vx=x*(26+q*4);P.vz=z*(26+q*4);P.vy=5;P.air=true;P.jumps=1;}],
 leap:[q=>'One giant jump',q=>{if(inTower())return false;P.vy=21+q*2;P.air=true;P.jumps=1;}],
 rush:[q=>`Run ${50+q*10}% faster for ${8+q*2} s`,q=>addBuff('speed',.5+q*.1,8+q*2,'👟')],
 moon:[q=>`Float like on the Moon for ${10+q*3} s`,q=>{addBuff('moon',1,10+q*3,'🌙');P.vy=12;P.air=true;P.jumps=0;}],
 magnet:[q=>`Pull coins from far away for ${12+q*3} s`,q=>addBuff('magnet',9+q*2,12+q*3,'🧲')],
 xp:[q=>`Level up ${50+q*25}% faster for ${40+q*10} s`,q=>addBuff('xp',.5+q*.25,40+q*10,'📘')],
 coin:[q=>`+${40+q*20}% coins for ${40+q*10} s`,q=>addBuff('coin',.4+q*.2,40+q*10,'🪙')],
 sniff:[q=>'Find a hidden chest',q=>{const c=chests.filter(o=>!S.chest.got.includes(o.i)).sort((a,b)=>Math.hypot(a.x-me.position.x,a.z-me.position.z)-Math.hypot(b.x-me.position.x,b.z-me.position.z))[0];if(!c){toast('You already found every chest today!');return false;}if(!world.visible){toast('Use this outside.');return false;}sniffT={x:c.x,z:c.z,t:25};toast('Follow the sparkles to a hidden chest!',2600);}],
 water:[q=>`Rain: plants grow ${20+q*8}% faster`,q=>{const L=S.plots.filter(p=>p&&!ready(p));if(!L.length){toast('Plant some seeds first!');return false;}L.forEach(p=>{p.end-=p.dur*1000*(.2+q*.08);p.w=(p.w||0)+1;});save();drawPlots();toast('It rains on your garden!',2200);}],
 lucky:[q=>'Your next egg is a lucky egg',q=>{if(S.lk){toast('Your next egg is already lucky!');return false;}S.lk=true;toast('🍀 Your next egg will be lucky!',2400);}],
 treat:[q=>`Answer a question for ${15+q*10} coins`,q=>{quickQ('A treat from your pet!',()=>{addCoins(15+q*10);pop('+'+(15+q*10)+' 🪙','#ffe27a');});}],
 party:[q=>'Fireworks party',q=>{startDance(me,q);for(let k=0;k<5+q;k++)setTimeout(()=>{if(me){burst(me.position.x+(Math.random()-.5)*12,me.position.y+7+Math.random()*4,me.position.z+(Math.random()-.5)*12,PARTY,50,11);SND.pop();}},k*320);}],
 giant:[q=>`Become a giant for ${10+q*2} s`,q=>{size={s:1.7+q*.12,t:10+q*2};shakeCam(.4);}],
 tiny:[q=>`Become tiny and fast for ${10+q*2} s`,q=>{size={s:.5,t:10+q*2};addBuff('speed',.35+q*.05,10+q*2,'🐁');}],
 guard:[q=>'Your next wrong answer keeps your combo',q=>{if(S.guard){toast('Your combo is already safe.');return false;}S.guard=true;}],
 rest:[q=>'Your other pets get their powers back',q=>{let n=0;S.eq.forEach(id=>{if(skCd[id]>0){skCd[id]=0;n++;}});if(!n){toast(S.eq.length<2?"This power needs other pets with you.":"Your other pets are ready already.");return false;}}]};
const B={
 heal:[q=>`+${q>2?2:1} heart${q>2?'s':''}`,(q,r)=>{if(r.hearts>=r.mh){toast('Your hearts are full.');return false;}r.hearts=Math.min(r.mh,r.hearts+(q>2?2:1));}],
 bubble:[q=>'A shield that blocks one hit',(q,r)=>{if(r.bubble){toast('You already have a shield.');return false;}r.bubble=true;}],
 power:[q=>`${1+Math.ceil(q/2)} stronger shot${q>0?'s':''}`,(q,r)=>{r.power+=1+Math.ceil(q/2);}],
 freeze:[q=>`The boss stops attacking for ${5+q} s`,(q,r)=>{r.at=Math.max(r.at,0)+5+q;burst(BB.x,7,BB.z,[0xbfeaff,0xffffff],60,12);}],
 clear:[q=>'Blow all dangers away',(q,r)=>{clearHaz(r);burst(BB.x,1,BB.z,0xffffff,70,18);}],
 hint:[q=>'Take away one wrong answer',(q,r)=>bossHint(r)],
 drain:[q=>`The final power loses ${20+q*5}%`,(q,r)=>{r.ch=Math.max(0,r.ch-.2-q*.05);r.extra+=1+q*.5;}],
 time:[q=>`+${3+q} seconds for the next final power`,(q,r)=>{if(r.sig&&r.sig.ph==='ask'){if(!r.sig.max)return false;r.sig.max+=3+q;}else r.extra+=3+q;}],
 swift:[q=>`Fast feet, and nothing can hit you for ${3+q*.5} s`,(q,r)=>{r.inv=Math.max(r.inv,3+q*.5);addBuff('speed',.5,3+q*.5,'👟');}],
 skip:[q=>'Change the question',(q,r)=>{if(!orbC){toast('Wait for a question first.');return false;}clearOrbs();hideQ();r.qt=.3;}],
 dbl:[q=>q>2?'Your next 2 right answers hit twice':'Your next right answer hits twice',(q,r)=>{r.dbl=(r.dbl||0)+(q>2?2:1);}],
 zap:[q=>'Zap all helpers and lose no time',(q,r)=>{r.mins.forEach(m=>{burst(m.g.position.x,1,m.g.position.z,PARTY,20,8);drop(m.g);});r.mins=[];r.webs.forEach(w=>world.remove(w.g));r.webs=[];r.slow=false;r.at+=2;}]};
// pet : name of the power : picture : world part : boss part. No two pets have the same pair.
const SK={};`bunny:Bunny Hop:🐰:leap:swift|crab:Side Step:🦀:dash:swift|gummy:Gummy Hug:🐻:treat:heal|kancil:Clever Trick:🦌:sniff:skip|bolt:Turbo Charge:🔋:rush:power|trike:Horn Charge:🦕:dash:power|cloudy:Soft Rain:🐑:water:clear
fox:Fox Dash:🦊:dash:skip|penguin:Ice Slide:🐧:rush:freeze|cuppy:Sweet Party:🧁:party:heal|enggang:Sky Call:🦜:leap:clear|blob:Slime Split:🟢:tiny:zap|raptor:Raptor Run:🦖:rush:swift|moonwolf:Moon Howl:🐺:moon:drain
owl:Wise Eye:🦉:xp:hint|narwhal:Horn Magnet:🐳:magnet:power|candyuni:Sugar Rain:🍬:lucky:heal|harimau:Tiger Roar:🐯:rush:zap|comet:Comet Trail:☄️:lucky:dbl|snowy:Snow Angel:⛄:party:freeze|sparkle:Star Dust:✨:coin:hint|barong:Lion Dance:🦁:party:dbl|ketu:Raya Feast:🍙:treat:power|beruang:Bear Nap:🐻‍❄️:rest:heal|merak:Peacock Fan:🦚:coin:clear|bronto:Big Stomp:🦕:giant:clear|astropup:Space Walk:🐶:moon:dbl|griffin:Griffin Guard:🦅:guard:bubble
deer:Golden Path:🦌:sniff:drain|pearl:Pearl Rain:🐉:water:bubble|sugar:Sugar Rush:🍭:rush:heal|naga:Naga Gold:🐲:coin:power|phoenix:Rise Again:🔥:leap:heal|muddle:System Reboot:🤖:rest:skip|magmini:Lava Jump:🌋:leap:power|yeti:Snow Giant:🧊:giant:freeze|krakling:Tentacle Grab:🐙:magnet:zap|voidling:Void Step:🌌:dash:drain|eaglet:Thunder Dive:⚡:dash:dbl|spidey:Web Trap:🕷️:tiny:freeze|ticktock:Rewind:⏰:rest:time|mummy:Old Secrets:🐈:sniff:hint|cosmo:Big Bang:💫:xp:dbl|rex:Dino Roar:🦖:giant:zap|skydragon:Sky Ride:🐉:moon:swift|luma:Star Light:🌟:guard:hint|babynom:Big Bite:😋:magnet:clear|moka:Shadow Hide:🐈‍⬛:tiny:drain|starwhale:Whale Song:🐋:water:freeze
garuda:King of the Sky:🦅:leap:dbl|kirin:Rainbow Wish:🌈:coin:heal|titan:Titan Power:🗿:giant:power|moonking:Moon Kingdom:🐇:moon:bubble|nagaking:Royal Luck:👑:lucky:drain|chrono:Time Stop:⏳:rest:freeze|goldcat:Lucky Paw:🐱:magnet:dbl`.split(/[|\n]/).forEach(l=>{const [id,n,e,w,b]=l.split(':');SK[id]={n,e,w,b};});
const skQ=id=>PETS[id].r,skWait=id=>Math.round(48-skQ(id)*5-Math.min(4,(S.pets[id]||1)-1)*2); // seconds to recharge: rarer pets and higher levels are faster
const skTxt=id=>{const k=SK[id];return k?`<b>${k.e} ${k.n}</b><br>${W[k.w][0](skQ(id))}. In boss fights: ${B[k.b][0](skQ(id)).replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase())}.`:'';};
const skCd={};let size=null,sniffT=null,skKey='';
function bossHint(r){const s=r.sig;if(s){if(s.ph!=='ask')return false;const L=[...$('sig').querySelectorAll('[data-i]')].filter(b=>!b.disabled&&!s.q.opts[+b.dataset.i].c);if(L.length<2){toast('Only one hint for each question.');return false;}const b=pick(L);b.disabled=true;b.classList.add('x');return;}
 const L=orbs.filter(o=>!o.gone&&Qn&&o.i!==Qn.ci);if(!orbC||L.length<2){toast(orbC?'Only one hint for each question.':'Wait for a question first.');return false;}const o=pick(L);o.gone=true;Qn.dead.push(o.i);burst(o.x,1.6,o.z,0x8088a8,18,6);drop(o.g);drawBan();}
function petPower(i){const id=S.eq[i],k=SK[id],r=raid;if(!k||!me||S.paused||modalOpen||run||cine||P.fly||(hs&&hs.on)||(area&&area.noPower)||(home&&home.edit))return;if(skCd[id]>0){toast(k.n+' needs '+Math.ceil(skCd[id])+' s. Right answers make it faster!',1500);SND.no();return;}
 if(r&&(!r.on||r.stun>0))return;if(r&&r.sig&&!(r.sig.ph==='ask'&&(k.b==='hint'||k.b==='time'))){return;}
 const ok=r?B[k.b][1](skQ(id),r):W[k.w][1](skQ(id));if(ok===false){SND.no();return;}
 skCd[id]=skWait(id);SND.lvl();pop(k.e+' '+k.n+'!','#ffe45c');const g=petG[i];if(g){burst(g.position.x,g.position.y+1,g.position.z,[PETS[id].c,PETS[id].c2,0xffffff],34,8);g.userData.wow=1.2;}burst(me.position.x,me.position.y+1.5,me.position.z,PARTY,18,6);if(r){drawBoss();}drawSkills();}
function drawSkills(){const L=S.eq.filter(id=>SK[id]),show=L.length&&me&&(S.mode==='solo'||S.mode==='student')&&!run&&!cine&&!(hs&&hs.on)&&!(area&&area.noPower)&&!(home&&home.edit);$('sk').classList.toggle('hide',!show);if(!show)return;
 const k=L.join();if(k!==skKey){skKey=k;$('sk').innerHTML=S.eq.map((id,i)=>SK[id]?`<button data-i="${i}" aria-label="${SK[id].n}"><kbd>${'ZXC'[i]}</kbd>${SK[id].e}<i></i></button>`:'').join('');$('sk').querySelectorAll('button').forEach(b=>b.onclick=()=>petPower(+b.dataset.i));}
 $('sk').querySelectorAll('button').forEach(b=>{const id=S.eq[+b.dataset.i],c=skCd[id]||0;b.lastElementChild.style.height=Math.min(100,100*c/skWait(id))+'%';b.classList.toggle('rdy',c<=0);});}
let skT=0;function stepSkills(dt){for(const k in buffs)if(buffs[k].t>0)buffs[k].t-=dt;const f=1+Math.min(1,pow('cool'));for(const k in skCd)if(skCd[k]>0){skCd[k]-=dt*f;if(skCd[k]<=0&&S.eq.includes(k))SND.pop();}
 if(size){size.t-=dt;const k=size.t>0?size.s:1,s=me.scale.x+(k-me.scale.x)*Math.min(1,dt*6);me.scale.setScalar(s);if(size.t<=-1){me.scale.setScalar(1);size=null;}}
 petG.forEach(g=>{const u=g.userData;if(u.wow>0){u.wow-=dt;g.scale.setScalar(1+Math.sin(Math.max(0,u.wow)*9)*.25*Math.max(0,u.wow));if(u.wow<=0)g.scale.setScalar(1);}});
 if(sniffT){sniffT.t-=dt;const p=me.position,dx=sniffT.x-p.x,dz=sniffT.z-p.z,d=Math.hypot(dx,dz);if(sniffT.t<=0||d<3||!world.visible)sniffT=null;else if(Math.random()<dt*26){const k=1.5+Math.random()*Math.min(9,d);puff(p.x+dx/d*k,p.y+.6+Math.random(),p.z+dz/d*k,pick([0xffe27a,0xffffff,0xffc21a]),{vx:dx/d*4,vz:dz/d*4,vy:1,g:0,life:.8,s:.26});}}
 skT-=dt;if(skT<=0){skT=.25;drawSkills();const L=Object.keys(buffs).filter(k=>buffs[k].t>0);$('pBuff').classList.toggle('hide',!L.length);if(L.length)$('pBuff').textContent=L.map(k=>buffs[k].e+Math.ceil(buffs[k].t)).join('  ');}}
// ----- THINGS IN YOUR HOME. Some help you for a few minutes, some give a small gift once a day. -----
const once=(id,c,m)=>{if(home&&home.visit){toast('This is for the owner of the home.');return;}if(S.hd.d!==today())S.hd={d:today(),got:[]};if(S.hd.got.includes(id)){toast('Come back tomorrow for more!');SND.no();return;}quickQ(m,()=>{if(S.hd.got.includes(id))return;S.hd.got.push(id);addCoins(c);save();SND.win();pop('+'+c+' 🪙','#ffe27a');});};
const feel=(k,v,min,e,m)=>{addBuff(k,v,min*60,e);toast(m+' '+PTXT[k](v)+' for '+min+' minutes.',3200);SND.lvl();me.userData.happy=3;};
const both=(id,f)=>{const o=ACT[id][1];ACT[id][1]=(x,z,g)=>{o(x,z,g);f(x,z,g);};},glow=(x,z,g)=>{const h=g.userData.off=!g.userData.off;g.traverse(c=>{if(c.isSprite)c.visible=!h;});toast(h?'Light off':'Light on',900);SND.pop();};
const HF={ // what each thing does, shown in the shop
 bed:'Nap: level up 25% faster for 5 min',bunk:'Nap: level up 30% faster for 5 min',stove:'Cook: walk 15% faster for 3 min',fridge:'Snack: jump 15% higher for 3 min',bbq:'Satay: 20% more boss power for 5 min',icecart:'Ice cream: +20% coins for 3 min',bath:'Bubble bath: pet powers recharge 40% faster for 4 min',teddy:'Hug: +1 heart in boss fights for 5 min',desk:'Study: level up 20% faster for 4 min',
 sofa:'Relax: pet powers are ready again',beanbag:'Relax: pet powers are ready again',petbed:'Pets rest: powers are ready again',petcastle:'Pets play: powers recharge 60% faster for 5 min',chair:'Sit: +10% coins for 3 min',table:'Eat together: +1 heart for 5 min',fire:'Marshmallows: 15% more boss power for 5 min',tv:'Watch a quiz show',shelf:'Read a book: 3 seconds more for final powers, 5 min',gazebo:'Picnic: +15% coins for 4 min',
 treeh:'Pick cherries: 10 coins a day',pond:'Go fishing for the right answer',fount:'Make a wish: 40 coins a day',windmill:'Make flour: 50 coins a day',plantp:'Water it: 5 coins a day',flowers:'Water them: 6 coins a day',rocket:'Blast off: moon jumps for 3 min',slide:'Slide down!',tramp:'Bounce very high',trophy:'Polish it: 20% more boss power for 5 min',lamp:'Turn the light on or off',flamp:'Turn the light on or off',
 xtree:'Open a present: 25 coins a day',lampion:'Make a wish: 20 coins a day',pelita:'Turn the light on or off',flag:'Salute: walk 10% faster for 5 min',firework:'Light the fireworks',piano:'Play music',drums:'Play the drums',arcadeh:'Play all mini-games at home',gamepc:'Play all mini-games at home',scope:'Learn about space',globe:'Learn about the world',robot:'Talk to a robot',wboard:'Answer questions for coins',wardrobe:'Change your hat',clockg:'Tells the real time',easel:'Paint',aqua:'Feed the fish',medals:'See your trophies',dragonst:'Roar!',mailbox:'See your likes',hoop:'Shoot the ball',swing:'Swing',pool:'Jump in',scar:'Honk',heli:'Start the engine',portal:'Go somewhere far away'};
both('bed',()=>feel('xp',.25,5,'📘','Zzz…'));both('bunk',()=>feel('xp',.3,5,'📘','Zzz…'));both('stove',()=>feel('speed',.15,3,'👟','Yummy!'));both('fridge',()=>feel('jump',.15,3,'🐸','Crunch!'));both('bbq',()=>feel('power',.2,5,'💪','Satay!'));both('icecart',()=>feel('coin',.2,3,'🪙','Yum!'));both('bath',()=>feel('cool',.4,4,'🐾','So clean!'));both('teddy',()=>feel('heart',1,5,'❤️','Hug!'));both('desk',()=>addBuff('xp',.2,240,'📘'));
const petsReady=()=>{Object.keys(skCd).forEach(k=>skCd[k]=0);toast('Your pets are full of energy!',2000);SND.lvl();me.userData.happy=3;drawSkills();};
Object.assign(ACT,{sofa:['Relax with your pets',petsReady],beanbag:['Relax with your pets',petsReady],petbed:['Let your pets rest',petsReady],petcastle:['Play with your pets',()=>feel('cool',.6,5,'🐾','Your pets love it!')],chair:['Sit down',()=>feel('coin',.1,3,'🪙','A nice rest.')],table:['Eat together',()=>feel('heart',1,5,'❤️','A good meal!')],fire:['Roast marshmallows',()=>feel('power',.15,5,'💪','Sweet and warm!')],
 tv:['Watch a quiz show',()=>startTF()],shelf:['Read a book',()=>feel('time',3,5,'⏰','A good story!')],gazebo:['Have a picnic',()=>feel('coin',.15,4,'🪙','A lovely picnic!')],treeh:['Pick cherries',()=>once('treeh',10,'Answer right to pick the cherries!')],pond:['Go fishing',()=>startFish()],fount:['Make a wish',()=>once('fount',40,'Answer right to make your wish!')],windmill:['Make flour',()=>once('windmill',50,'Answer right to turn the windmill!')],
 plantp:['Water the plant',()=>once('plantp',5,'Answer right to water the plant!')],flowers:['Water the flowers',()=>once('flowers',6,'Answer right to water the flowers!')],rocket:['Blast off!',(x,z,g)=>{shakeCam(.8);SND.boom();for(let i=0;i<40;i++)puff(x+(Math.random()-.5)*2,.4,z+(Math.random()-.5)*2,pick([0xffc21a,0xff6a1a,0xffffff]),{vx:(Math.random()-.5)*9,vz:(Math.random()-.5)*9,vy:2,life:1.2,s:.5});P.vy=22;P.air=true;P.jumps=0;feel('moon',1,3,'🌙','3, 2, 1, blast off!');}],
 slide:['Slide down',(x,z,g)=>{const a=g.rotation.y;me.position.set(x-Math.sin(a)*.5,2.4,z-Math.cos(a)*.5);P.vx=Math.sin(a)*16;P.vz=Math.cos(a)*16;P.vy=4;P.air=true;SND.jump2();me.userData.happy=3;}],trophy:['Polish the statue',()=>feel('power',.2,5,'💪','So shiny!')],lamp:['Light on or off',glow],flamp:['Light on or off',glow],pelita:['Light on or off',glow],xtree:['Open a present',()=>once('xtree',25,'Answer right to open the present!')],lampion:['Make a wish',()=>once('lampion',20,'Answer right to make your wish!')],flag:['Salute the flag',()=>feel('speed',.1,5,'👟','Merdeka!')]});
