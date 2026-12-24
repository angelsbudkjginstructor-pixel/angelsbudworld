
/* ---------- 7B. BOSS FIGHT SOUNDS (v10.2) + the teacher's sound control ---------- */
// S.tSnd is set by the teacher: 0 = all sound, 1 = quiet (no music, soft effects), 2 = silent
function muted(){return S.mute||S.tSnd===2;}
const SNDN=['All sound','Quiet','Silent'];
function setVol(){if(volG)volG.gain.value=S.tSnd===1?.4:calmZ?.65:1;if(S.tSnd===2)try{speechSynthesis.cancel();}catch(e){}}
let nBuf=null;
// noise: hiss, crash, wind. d = seconds, a -> b = how bright it starts and ends, v = volume, w = wait
function noise(d,a,b,v,kind,w,q){if(!nBuf||nBuf.sampleRate!==AC.sampleRate){nBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const c=nBuf.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;}
 const t=AC.currentTime+(w||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nBuf;s.loop=true;f.type=kind||'lowpass';f.Q.value=q||.8;f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+d+.02);}
const T1=(a,b,d,ty,v,w)=>tone(a,AC.currentTime+(w||0),d,ty,v,b);
// the voice of each boss: [low note, sound type, how many shakes, hiss]
const VOICE=[[190,'square',5,0],[95,'sawtooth',2,.12],[125,'sawtooth',3,.1],[110,'triangle',6,.14],[88,'sawtooth',2,.2],[780,'sawtooth',3,.05],[320,'square',8,.12],[150,'square',4,.04],[135,'triangle',3,.16],[104,'sawtooth',5,.16]];
function growl(k,len,from,to,v,w){const q=VOICE[k]||VOICE[0],n=q[2],L=len/n;for(let i=0;i<n;i++){const m=from+(to-from)*i/n,m2=from+(to-from)*(i+1)/n;T1(q[0]*m*1.12,q[0]*m2*.92,L*1.5,q[1],v*(q[1]==='triangle'?1.3:1),(w||0)+i*L);T1(q[0]*m*1.7,q[0]*m2*1.35,L*1.4,q[1],v*.45,(w||0)+i*L);}if(q[3])noise(len,q[0]*9,q[0]*4,q[3]*v*8,'bandpass',w,1.2);}
const SFX={
 intro(k){noise(1.1,500,70,.3);growl(k,1.1,1.1,.8,.1,.25);},           // boss appears
 angry(k){growl(k,.9,.9,1.7,.11);noise(.7,300,1500,.12,'bandpass');},   // half health
 atk(k){growl(k,.35,1.3,1,.055);},                                    // boss is about to attack
 die(k){growl(k,1.5,1.6,.55,.11);for(let i=0;i<6;i++)noise(.4,900,90,.22,'lowpass',.15+i*.3);},
 hit(k,big){noise(.22,1800,160,.5);T1(240,75,.2,'triangle',.3);growl(k,.2,2,1.4,.06,.05);if(big){T1(660,1320,.16,'triangle',.12,.04);T1(990,1980,.2,'triangle',.1,.12);}}, // your shot lands
 shot(big){T1(big?1700:1400,big?160:240,big?.42:.28,'sawtooth',.06);if(big)noise(.35,3500,500,.1,'bandpass');},
 clang(){[620,1130,1710].forEach((f,i)=>T1(f,f*.97,.4-i*.08,'triangle',.12));noise(.08,5000,2500,.12,'highpass');}, // shield hit
 glass(){[1900,2500,3100,2200,3600].forEach((f,i)=>T1(f,f*.8,.22,'triangle',.08,i*.05));noise(.45,7000,2500,.14,'highpass');}, // shield breaks
 shieldUp(){T1(260,880,.5,'triangle',.14);T1(390,1320,.5,'sine',.09,.08);},
 ouch(){noise(.18,1500,180,.55);T1(360,150,.24,'square',.07);T1(520,260,.2,'triangle',.14,.03);},       // you got hit
 bubble(){T1(500,1500,.12,'sine',.18);noise(.12,4000,1500,.08,'bandpass',.05);},
 ko(){[440,370,311,233].forEach((f,i)=>T1(f,f*.96,.24,'triangle',.15,.15+i*.16));},                      // no hearts left
 heart(){T1(150,90,.12,'triangle',.24);T1(130,80,.14,'triangle',.2,.18);},                             // last heart warning
 power(){[660,880,1175,1568].forEach((f,i)=>T1(f,f,.14,'triangle',.12,i*.06));},
 stomp(){noise(.45,420,70,.36);T1(170,60,.35,'triangle',.3);noise(.7,300,1100,.09,'bandpass',.08);},     // wave
 close(){noise(.9,1400,260,.14,'bandpass');T1(520,180,.7,'sine',.1);},                                 // wave closing in
 fall(){T1(1500,420,1.45,'sine',.055);},                                                              // rocks falling
 crash(lava){noise(.42,1000,90,.32);T1(150,65,.25,'triangle',.2);if(lava)noise(1.1,5000,1800,.07,'highpass',.15);},
 charge(){T1(140,620,1.05,'sawtooth',.045);T1(210,930,1.05,'triangle',.07);},                         // warning before beam or slam
 beam(){T1(520,430,.9,'sawtooth',.05);T1(524,440,.9,'square',.03);noise(.5,2500,900,.09,'bandpass');},
 slam(){noise(.5,650,60,.4);T1(190,55,.4,'triangle',.32);},
 zap(){noise(.16,8000,1200,.28,'highpass');T1(2200,140,.16,'sawtooth',.09);noise(.4,500,80,.2,'lowpass',.08);},
 web(){noise(.22,900,300,.24,'bandpass',0,2);T1(300,620,.16,'sine',.12,.05);},
 hole(){noise(1.8,250,1500,.14,'bandpass',0,3);T1(420,110,1.8,'sine',.12);},
 helper(){[700,950,820].forEach((f,i)=>T1(f,f*1.4,.09,'square',.045,i*.1));},
 squash(){T1(900,220,.16,'square',.05);noise(.12,2200,500,.16,'bandpass');},
 ink(){noise(.3,700,160,.3);T1(260,90,.28,'sine',.18);noise(.15,1500,500,.12,'bandpass',.18);},
 heal(){[330,415,494,659].forEach((f,i)=>T1(f,f*1.02,.24,'sine',.12,i*.09));},
 sig(k){noise(1.2,700,70,.34);growl(k,1.4,.8,1.8,.11,.2);[0,.5,1].forEach(w=>{T1(330,320,.32,'square',.05,w);T1(247,240,.32,'square',.05,w+.25);});}, // final power alarm
 launch(){noise(.55,400,3200,.2,'bandpass');T1(200,900,.5,'sawtooth',.06);},
 block(){SFX.clang();T1(523,1047,.3,'triangle',.16,.08);T1(784,1568,.35,'triangle',.12,.18);},
 // the final power hits you: every kind sounds different
 blow(k){({box:()=>[900,300,1200,200,700].forEach((f,i)=>T1(f,f,.08,'square',.06,i*.07)),rock:()=>SFX.crash(true),ice:()=>SFX.glass(),ink:()=>SFX.ink(),fire:()=>noise(1,2600,300,.24,'bandpass'),bolt:()=>SFX.zap(),web:()=>SFX.web(),gear:()=>[0,.14,.28,.42].forEach(w=>T1(1400,900,.05,'square',.07,w)),eye:()=>{T1(500,180,.9,'triangle',.14);T1(530,170,.9,'triangle',.12);},star:()=>noise(1.3,4000,90,.3)}[k]||(()=>0))();noise(.5,700,70,.3);}};
// play only when allowed, and never the same sound twice at the same moment (4 rocks landing = 1 crash)
const sLast={};Object.keys(SFX).forEach(k=>{const f=SFX[k];SFX[k]=(...a)=>{if(muted()||!audio())return;const n=performance.now();if(!window.ABW_RAW&&n-(sLast[k]||-999)<70)return;sLast[k]=n;if(window.ABW_LOG)window.ABW_LOG.push(k);try{f(...a);}catch(e){}};});
