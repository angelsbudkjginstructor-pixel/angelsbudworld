
/* ---------- 15ZE. ENERGY AND HEALTH (v22): looking after yourself is a power-up, never a punishment ----------
   S.en  = energy, 0 to 100. It goes down slowly while walking.        S.ill = my illness ('' = healthy)
   S.pk  = the pet that is ill ('' = none)                              S.nt  = seconds until the next illness can come
   Healthy + full of energy = SUPER ENERGY (faster, stronger). Tired or ill = only a little slower.
   It never makes a student slower in a boss fight, in the Sky Tower or in calm mode, and nobody can lose anything. */
const EN={use:.055,sup:70,low:25,fast:.1,strong:.1,tired:.12,sick:.1,gapMin:780,gapMax:1500}; // change the numbers here
// illness: [picture, what you feel, how you say it, the same in BM, what to do, the same in BM]
const ILLS={cold:['🤧','You keep sneezing.','I have a cold.','Saya selesema.','Rest and drink warm water.','Berehat dan minum air suam.'],
 tummy:['🤢','Your tummy hurts.','I have a stomach ache.','Saya sakit perut.','Rest and eat plain food.','Berehat dan makan makanan biasa.'],
 head:['🤕','Your head hurts.','I have a headache.','Saya sakit kepala.','Rest in a quiet room.','Berehat di bilik yang sunyi.'],
 fever:['🤒','You feel very hot.','I have a fever.','Saya demam.','Rest, drink water and see a doctor.','Berehat, minum air dan jumpa doktor.'],
 tooth:['😖','Your tooth hurts.','I have a toothache.','Saya sakit gigi.','Brush your teeth and see a dentist.','Gosok gigi dan jumpa doktor gigi.']};
const isFit=()=>S.en>=EN.sup&&!S.ill&&!S.pk;
// used by pow() in legend.js: the small bonus or the small slow-down
function needPow(k){if(k!=='speed'&&k!=='power')return 0;if(isFit())return k==='speed'?EN.fast:EN.strong;
 if(k==='power'||calm()||raid||tw.cp||(area&&area.k!=='city'))return 0;return -(S.en<EN.low?EN.tired:0)-(S.ill?EN.sick:0);}
const newGap=()=>EN.gapMin+Math.random()*(EN.gapMax-EN.gapMin);
function addEn(n,quiet){const was=isFit();S.en=clamp(S.en+n,0,100);if(n>0&&!quiet)pop('+'+n+' ⚡','#8dffb8');if(!was&&isFit()){setTimeout(()=>{pop('SUPER ENERGY!','#ffe45c');SND.lvl();},500);if(me)burst(me.position.x,me.position.y+2,me.position.z,[0xffe45c,0x8dffb8,0xffffff],40,9);}drawEn();save();}
function drawEn(){const e=$('pEn'),on=S.mode==='solo'||S.mode==='student';e.classList.toggle('hide',!on);if(!on)return;const c=isFit()?'sup':S.ill||S.pk||S.en<EN.low?'low':'',t='⚡ '+Math.round(S.en)+(S.ill?' '+ILLS[S.ill][0]:'')+(S.pk?' 🐾💊':'');if(e.textContent!==t)e.textContent=t;e.className='pill '+c;}
const emo=(e,s)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(128,128,x=>{x.font='92px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);}),fog:false}));m.scale.set(s||1.4,s||1.4,1);return m;};
function getIll(){const pets=S.eq.filter(k=>PETS[k]);if(pets.length&&Math.random()<.5){S.pk=pick(pets);toast('🐾 '+PETS[S.pk].n+' does not feel well. Tap ⚡ to call the pet ambulance!',4800);}
 else{S.ill=pick(Object.keys(ILLS));toast(ILLS[S.ill][0]+' '+ILLS[S.ill][1]+' Tap ⚡ to call the ambulance!',4800);}SND.shake();save();drawEn();}
function getWell(pet){if(pet){S.pk='';petsReady();}else S.ill='';S.nt=newGap();addCoins(25);SND.win();me.userData.happy=4;burst(me.position.x,3,me.position.z,[0xff6b9d,0xffffff,0x8dffb8],60,10);addEn(20);}
let enT=0,enS=0,enLow=false;
function stepNeeds(dt){if(S.mode!=='solo'&&S.mode!=='student')return;if(Math.hypot(P.vx,P.vz)>2&&!raid)S.en=Math.max(0,S.en-dt*EN.use);
 if(!S.ill&&!S.pk&&!calm()){S.nt-=dt;if(S.nt<=0&&!busy()&&levelOf(S.xp)>1)getIll();} // busy() is true in games, fights and other places: nobody gets ill there
 if(S.ill&&me&&Math.random()<dt*.35)puff(me.position.x,me.position.y+3.2,me.position.z,0x9be7a0,{vy:1,g:0,life:1.3,s:.24});
 enT-=dt;if(enT>0)return;enT=.5;enS+=.5;if(enS>20){enS=0;save();}drawEn();
 if(S.en<EN.low&&!enLow){enLow=true;if(!busy())toast('⚡ You are getting tired. Eat something to feel strong again!',3400);}else if(S.en>EN.low+10)enLow=false;
 petG.forEach((g,i)=>{const on=!!S.pk&&S.eq[i]===S.pk,u=g.userData;if(on&&!u.ill){u.ill=emo('🤒',.9);u.ill.position.y=2;g.add(u.ill);}else if(!on&&u.ill){drop(u.ill);u.ill=null;}});}
// ----- the window behind the ⚡ sign -----
function openCare(){const go=!busy()||(area&&area.k==='city'&&!area.job&&!area.cut&&!area.em);openModal('⚡ How do I feel?','#0f766e');const st=isFit()?'🌟 Super Energy! You are faster and stronger.':S.en<EN.low?'You are tired. Eat something!':S.ill||S.pk?'Someone needs a doctor.':'You are fine. Eat to reach '+EN.sup+' for Super Energy.';
 $('mBody').innerHTML=`<div class="q">${st}</div><div class="tbar en"><i style="width:${Math.round(S.en)}%"></i><b>⚡ ${Math.round(S.en)} / 100</b></div><p style="text-align:center;font-weight:500;margin:12px 0">${S.ill?ILLS[S.ill][0]+' '+ILLS[S.ill][1]:'💚 You are healthy.'}<br>${S.pk?'🤒 '+esc(PETS[S.pk].n)+' is ill.':'🐾 Your pets are healthy.'}</p>${S.ill?'<button class="big red" id="cA">🚑 Call the ambulance</button>':''}${S.pk?'<button class="big red" id="cP">🐾 Call the pet ambulance</button>':''}<button class="big green" id="cE">🍜 Go to the restaurant</button><button class="big plain" id="cC">🏙️ Go to Job City</button>${go?'':'<div class="msg">Finish what you are doing first.</div>'}<p style="font-weight:500;margin:10px 0 0">Food, a hotel bed, and a stove or a bed in your home also give energy.</p>`;
 const f=(id,o)=>{if($(id)){$(id).disabled=!go;$(id).onclick=()=>{closeModal();startCity(o);};}};f('cA',{amb:'hosp'});f('cP',{amb:'vet'});f('cE',{room:'rest'});f('cC',{});}
$('pEn').onclick=()=>{if(me&&S.mode!=='menu'&&!modalOpen&&!S.paused&&!run&&!cine&&!raid)openCare();};
// food and beds that students already know give energy too
['stove','fridge','bbq','icecart','table'].forEach(k=>both(k,()=>addEn(25)));['bed','bunk'].forEach(k=>both(k,()=>addEn(40)));{const o=TUSE[3];TUSE[3]=(a,q,X,Z)=>{o(a,q,X,Z);addEn(20);};}
