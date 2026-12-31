
/* ---------- 16. ONLINE ROOM (free, no server of our own: PeerJS) ---------- */
let peer=null,conn=null,sendTimer=0,tickN=0;
const remotes={},hostPlayers={},conns={};
const round={cm:0,on:false,left:0,id:0,paused:false,gs:0,mid:0,mt:'',calm:false,boss:null,bid:0,rc:0,hs:null,play:true,snd:0,bn:0,bl:null}; // rc = race number, hs = hide and seek, play = football/snowballs allowed, bl = last ball kick
// a timer that keeps running even when the teacher switches to another tab
function steady(fn,ms){try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),'+ms+')'],{type:'text/javascript'})));w.onmessage=fn;return ()=>w.terminate();}catch(e){const i=setInterval(fn,ms);return ()=>clearInterval(i);}}
function updateRemotes(list,self){const seen={};list.forEach(r=>{const id=r[0];if(id===self)return;seen[id]=1;let o=remotes[id];const ge=String(r[18]||'none.none').split('.'),look=r.slice(1,8).join()+ge;
  if(!o||o.look!==look){const old=o;if(o)drop(o.g);const g=makeAvatar({name:clean(r[1],14),color:num(r[2]),skin:num(r[3]),hair:clamp(num(r[4])|0,0,4),hairc:num(r[5]),hat:String(r[6]),armor:ge[0],blaster:ge[1]});scene.add(g);g.position.set(num(r[8]),num(r[9]),num(r[10]));o=remotes[id]={g,look,sn:old?old.sn:undefined,es:old?old.es:r[14]|0,pets:old?old.pets:[],pk:old?old.pk:'',v:0};}
  o.x=num(r[8]);o.y=num(r[9]);o.z=num(r[10]);o.ry=num(r[11]);o.zone=String(r[16]);kartC=num(r[2]);setRide(o.g,RIDES.some(h=>h[0]===r[17])?r[17]:'none');
  const pk=String(r[15]);if(pk!==o.pk){o.pets.forEach(drop);o.pk=pk;o.pets=pk.split('.').filter(k=>PETS[k]).slice(0,3).map(k=>{const p=makePet(k);p.position.set(o.x,o.y,o.z);scene.add(p);return p;});}
  setDisguise(o.g,num(r[22])|0);{const n=num(r[25]);if(o.sn!==undefined&&n!==o.sn&&playOk)throwSnow(o.g,false);o.sn=n;}
  if((r[14]|0)!==o.es){o.es=r[14]|0;showEmote(o.g,r[13]|0);}});
 Object.keys(remotes).forEach(id=>{if(!seen[id]){drop(remotes[id].g);remotes[id].pets.forEach(drop);delete remotes[id];}});}
function showEmote(g,i){if(i>=5){startDance(g,i-5);return;}if(!EMOTES[i])return;const u=g.userData;if(u.emo)drop(u.emo);const t=tex(128,128,x=>{x.font='92px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(EMOTES[i],64,70);});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,fog:false}));s.scale.set(1.7,1.7,1);s.position.y=5;g.add(s);u.emo=s;clearTimeout(u.et);u.et=setTimeout(()=>{drop(s);if(u.emo===s)u.emo=null;},3000);}
function noNet(){if(typeof Peer!=='undefined')return false;$('menuMsg').textContent='Class rooms need internet and the normal website link.';return true;}
function byeRoom(i){const b=round.boss,q=hostPlayers[i];if(b&&b.on&&q)b.gone+=q.bh; // keep the hits of a student who leaves
 delete conns[i];delete hostPlayers[i];}
function startTeacher(){if(noNet())return;S.mode='teacher';const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';S.code='';for(let i=0;i<4;i++)S.code+=A[Math.floor(Math.random()*A.length)];
 keepAwake();if(!startTeacher.up){startTeacher.up=true;try{customQ=JSON.parse(localStorage.getItem('abw_cq')||'[]').filter(validQ);}catch(e){customQ=[];}steady(hostTick,100);hqHost();steady(hqTick,1500);if(me)me.visible=false;petG.forEach(p=>p.visible=false);['menu','logo'].forEach(k=>$(k).classList.add('hide'));$('tpanel').classList.remove('hide');qInfo();$('tbossk').innerHTML=BOSSES.map((b,k)=>`<option value="${k}">${b.e} ${b.n} ${'⭐'.repeat(k+1)}</option>`).join('');C.dist=44;C.pitch=.75;C.yaw=0;}
 try{peer=new Peer(PREFIX+S.code,PEER_OPTS);}catch(e){toast('Could not open a room.',4000);return;}
 peer.on('open',()=>$('tcode').textContent=S.code);peer.on('error',e=>{if(e.type==='unavailable-id'){try{peer.destroy();}catch(x){}startTeacher();}else{toast('Network problem: '+e.type,5000);if($('tcode').textContent==='…')$('tcode').textContent='No link';}});
 peer.on('disconnected',()=>{try{if(!peer.destroyed)peer.reconnect();}catch(e){}});
 peer.on('connection',classConn);if(classWs)classWs();classWs=wsHost(PREFIX+S.code,classConn);}
let classWs=null;const classConn=c=>{if(Object.keys(conns).length>=40){c.close();return;}conns[c.peer]=c;c.on('data',d=>hostData(c,d));const bye=()=>{if(conns[c.peer]===c)byeRoom(c.peer);};c.on('close',bye);c.on('error',bye);}; // the same for both paths: direct and through the helper
function sendQs(c){try{if(c.open)c.send({t:'q',list:customQ});}catch(e){}}
function hostData(c,d){if(conns[c.peer]!==c)return; // a message from someone who already left
 if(d&&d.t==='hello'&&d.old&&d.old!==c.peer){const o=String(d.old),q=hostPlayers[o];if(q&&conns[o]&&Array.isArray(d.l)&&q.name===(clean(d.l[0],14)||'Player')){const oc=conns[o];byeRoom(o);try{oc.close();}catch(e){}}} // same student coming back: remove the old copy
 if(d&&d.t==='hello'&&gone.has(clean(Array.isArray(d.l)?d.l[0]:'',14))){try{c.send({t:'kick'});}catch(e){}byeRoom(c.peer);setTimeout(()=>{try{c.close();}catch(e){}},600);return;}if(hostExtra(c,d))return; // safety: only simple numbers and short clean text get in
 if(!d||(d.t!=='u'&&d.t!=='hello'))return;const p=hostPlayers[c.peer]||(hostPlayers[c.peer]={score:0,st:[0,0,0,0,0,0,0,0],bh:0}),l=Array.isArray(d.l)?d.l:[];
 p.look=[clean(l[0],14)||'Player',num(l[1]),num(l[2]),clamp(num(l[3])|0,0,4),num(l[4]),HATS.some(h=>h[0]===l[5])?l[5]:'none',TRAILS.some(h=>h[0]===l[6])?l[6]:'none'];p.name=p.look[0];p.grade=clamp(num(d.g)|0,1,7);
 p.x=clamp(num(d.x),-640,620);p.y=clamp(num(d.y),-40,120);p.z=clamp(num(d.z),-900,140);p.ry=num(d.ry);p.e=clamp(num(d.e)|0,-1,EMOTES.length+3);p.es=num(d.es)|0;p.zone=['hub','run','boss','tower','garden','eggs','arcade','temple','dungeon','home','race','story','floor','quest','level','calm','malaysia','ctown','kart','city'].includes(d.zn)?d.zn:'hub';p.ride=RIDES.some(h=>h[0]===d.rd)?d.rd:'none';const ge=Array.isArray(d.ge)?d.ge:[];p.gear=(ARMORS.some(h=>h[0]===ge[0])?ge[0]:'none')+'.'+(BLASTERS.some(h=>h[0]===ge[1])?ge[1]:'none');hostPlay(p,c,d);p.pets=(Array.isArray(d.p)?d.p:[]).filter(k=>PETS[k]).slice(0,3).join('.');
 if(d.rid===round.id){p.score=clamp(num(d.score),0,99999);if(Array.isArray(d.st))p.st=[0,1,2,3,4,5,6,7].map(i=>clamp(num(d.st[i])|0,0,9999));}
 if(round.boss&&d.bi===round.boss.id)p.bh=Math.max(p.bh,clamp(num(d.bh)|0,0,3000));if(round.boss&&d.bi===round.boss.id)p.bf=Math.max(p.bf||0,clamp(num(d.bf)|0,0,99));if(round.boss&&d.bi===round.boss.id){const n=clamp(num(d.br)|0,0,9999);if(n>(p.br||0))p.brT=Date.now();p.br=n;}if(d.t==='hello'){sendQs(c);sendLv(c);}}
let lastTick=0;
function hostTick(){const nowT=performance.now(),dt=lastTick?Math.min(2,(nowT-lastTick)/1000):.1;lastTick=nowT;if(round.on&&!round.paused){round.left-=dt;if(round.left<=0){round.left=0;round.on=false;toast('Round finished!',3000);}}
 const ids=Object.keys(hostPlayers),b=round.boss;if(b&&b.on){
  if(ids.length>b.n){const m=classHp(b.k,b.lv,Object.values(hostPlayers));if(m>b.max)b.max=m;b.n=ids.length;} // someone joined: stronger boss
  const heal=Math.min(b.max*.25,ids.reduce((t,i)=>t+(hostPlayers[i].bf||0),0)*Math.ceil(BOSSES[b.k].each*.25)); // missed final powers and knock-outs heal the boss a little
  b.hp=Math.round(clamp(b.max-ids.reduce((t,i)=>t+hostPlayers[i].bh,0)-b.gone+heal,0,b.max));
  if(!round.paused){b.ch+=dt/(SIGS[b.k].ch*Math.sqrt(LEVELS[b.lv].fast)*Math.max(.7,1-.03*(b.n-1))*(round.calm?1.6:1)+16);if(b.ch>=1){b.ch=0;b.sg++;}}
  if(!round.paused)teamTick(b,ids);if(b.hp<=0){b.on=false;toast('The class beat the boss!',4000);SND.win();}}
 const arr=ids.map(i=>{const p=hostPlayers[i];return [i].concat(p.look,[p.x,p.y,p.z,p.ry,p.score,p.e,p.es,p.pets,p.zone,p.ride,p.gear,p.hm,p.rd||0,p.rf||0,p.dg||0,(p.lk||[0,0])[0],(p.lk||[0,0])[1],p.sn||0,p.home?p.home.lv:4]);});hostPlayTick(dt,ids);
 const m={t:'s',p:arr,c:{f:S.focus,g:S.tGrade,on:round.on,left:Math.ceil(round.left),rid:round.id,pa:round.paused,gs:round.gs,cm:round.cm,mid:round.mid,mt:round.mt,ca:round.calm,sn:round.snd,...playCfg(),b:b?[b.id,b.hp,b.max,b.on,b.k,b.lv,b.sg,r2(b.ch),b.n,b.tc||0,b.tn||[]]:null}};
 Object.keys(conns).forEach(i=>{try{if(conns[i].open)conns[i].send(m);}catch(e){}});updateRemotes(arr.filter(r=>r[16]!=='run'&&r[16]!=='dungeon'&&r[16]!=='home'&&r[16]!=='race'&&!['story','floor','quest','level','malaysia','ctown','kart','city'].includes(r[16])),'');if(++tickN%6===0)drawTeacher();}
const ZN={hub:'Town',run:'Brain Run',floor:'Falling Floor',quest:'Endless Quest',level:'Student level',calm:'Calm Island',malaysia:'Malaysia',ctown:'Class town',kart:'Kart race',city:'Job City',story:'Story',boss:'Boss',tower:'Tower',garden:'Garden',eggs:'Eggs',arcade:'Arcade',temple:'Temple',dungeon:'In temple',home:'Home',race:'Race'};
function drawTeacher(){const R=Object.values(hostPlayers).sort((a,b)=>b.score-a.score),b=round.boss;$('tboss').textContent=b&&b.on?BOSSES[b.k].e+' Boss health: '+b.hp+' / '+b.max+' (tap to end)':'🤖 Start class boss raid';$('tstart').textContent=round.on?'⏱ '+Math.floor(round.left/60)+':'+String(Math.floor(round.left%60)).padStart(2,'0'):'▶ Start round';
 drawSolo();const ID=p=>Object.keys(hostPlayers).find(i=>hostPlayers[i]===p);setHtml($('tlist'),(R.length?'<table><tr><th>Name</th><th>⭐</th><th>Right</th><th>Needs help</th><th>Where</th><th></th></tr>'+R.map(p=>{let c=0,w=0,weak='',wa=.6;for(let k=0;k<4;k++){const a=p.st[k*2],z=p.st[k*2+1];c+=a;w+=z;if(a+z>=3&&a/(a+z)<wa){wa=a/(a+z);weak=SUBJ_NAME[SUBJ[k]].split(' ')[0];}}return `<tr><td>${esc(p.name)} (G${p.grade})</td><td>${p.score}</td><td>${c+w?Math.round(100*c/(c+w))+'%':'-'}</td><td>${weak}</td><td>${ZN[p.zone]}</td><td>${holdBtn(p.name,ID(p))} ${kickBtn(ID(p))}</td></tr>`;}).join('')+'</table>':'<small>Waiting for students. They type the room code and tap Join.</small>')+goneHtml());}
function downloadCSV(){const safe=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';},acc=(s,k)=>s[k*2]+s[k*2+1]?Math.round(100*s[k*2]/(s[k*2]+s[k*2+1])):'';
 const rows=[['Name','Grade','Score','Correct','Wrong','Math %','English %','BM %','Sejarah/Science %']];Object.values(hostPlayers).forEach(p=>{let c=0,w=0;for(let k=0;k<4;k++){c+=p.st[k*2];w+=p.st[k*2+1];}rows.push([p.name,p.grade,p.score,c,w,acc(p.st,0),acc(p.st,1),acc(p.st,2),acc(p.st,3)]);});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(safe).join(',')).join('\n')],{type:'text/csv'}));a.download='angels-bud-world-results.csv';document.body.appendChild(a);a.click();a.remove();}
function joinRoom(code){if(noNet())return;code=code.toUpperCase().trim();if(code.length!==4){$('menuMsg').textContent='Please type the 4-letter room code.';return;}$('menuMsg').textContent='Joining…';connectRoom(code,null);}
// ----- connect to the class. back = {old id, stop time} when the connection was lost and the game is trying to return by itself -----
let backT=0;const BACK_MS=300000; // keep trying for 5 minutes
function connectRoom(code,back){clearTimeout(backT);killPeer(peer);if(conn&&conn.ws)conn.close();
 const pr=peer=new Peer(undefined,PEER_OPTS);let opened=false,over=false,srv=false;const st={};
 const again=()=>{if(!back||over||opened||peer!==pr)return;over=true;clearTimeout(giveUp);killPeer(pr);if(S.mode!=='solo')return;if(Date.now()>back.until){S.back=false;netBadge();toast('Could not get back to the class. Ask your teacher for the room code.',5000);return;}backT=setTimeout(()=>connectRoom(code,back),3000);};
 const giveUp=setTimeout(()=>{if(back)again();else if(S.mode==='menu'&&peer===pr){killPeer(pr);joinFail(srv,code);}},back?20000:75000),slowT=setTimeout(()=>{if(!back&&!opened&&S.mode==='menu'&&peer===pr)$('menuMsg').textContent='Trying another way… this can take up to one minute.';},6000);
 // cn = the first link that works: direct, or through the helper
 const use=cn=>{if(peer!==pr||opened){cn.close();return;}conn=cn;S.id=cn.ws?cn.peer:pr.id;let stop=null,heard=0,closed=false;
  {opened=true;clearTimeout(slowT);clearTimeout(giveUp);S.mode='student';S.code=code;S.back=false;hqStop();classGate();if(S.paused){S.paused=false;$('pause').classList.add('hide');}if(back)toast('You are back in the class!',2500);else enter();sendMe('hello',back&&back.old);shareHome();netBadge();keepAwake();heard=Date.now();stop=steady(()=>{sendMe('u');if(Date.now()-heard>9000)gone();},100);}
  cn.on('data',d=>{heard=Date.now();if(!d||closed)return;if(d.t==='kick'){kicked=true;gone();return;}if(d.t==='lvs')gotLevels(d);else if(d.t==='s')applySnap(d);else if(['vh','liked','got','bra','twn'].includes(d.t))playMsg(d);else if(d.t==='q'&&Array.isArray(d.list))customQ=d.list.filter(validQ).slice(0,100);});
  const gone=()=>{if(closed)return;closed=true;if(stop)stop();try{cn.close();}catch(e){}if(S.mode!=='student'||peer!==pr)return;S.mode='solo';S.roundOn=false;S.focus='all';S.tGrade=0;S.tCalm=false;S.tSnd=0;setVol();S.paused=false;customQ=[];$('pause').classList.add('hide');hsClean();S.list=[];S.rc=undefined;S.cm=undefined;S.hsSeen=undefined;S.ballN=undefined;playOk=true;if(run&&run.race)endRun();$('lb').classList.add('hide');if(raid&&raid.online)stopRaid();lastB={id:-1,h:0,f:0};updateRemotes([],'');hud();
   if(kicked){netBadge();toast('Your teacher took you out of the class room. You can play alone.',6000);return;}S.back=true;netBadge();toast('Connection lost. Going back to your class…',4000);const old=S.id;backT=setTimeout(()=>connectRoom(code,{old,until:Date.now()+BACK_MS}),1000);};
  cn.on('close',gone);};
 pr.on('open',()=>{if(peer!==pr||srv)return;srv=true;dial(pr,PREFIX+code,use,st);});
 pr.on('error',e=>{if(back){again();return;}if(opened||peer!==pr)return;if(e.type==='peer-unavailable'){clearTimeout(giveUp);clearTimeout(slowT);killPeer(pr);$('menuMsg').textContent='Room not found. Check the code.';}else if(!srv){srv=null;dial(pr,PREFIX+code,use,st);st.now();}});}
// small sign at the top: is this student in the class or alone?
function netBadge(){const n=$('net');n.className='pill '+(S.mode==='student'?'on':S.back?'wait':'solo');n.textContent=S.mode==='student'?'🟢 Class '+S.code:S.back?'🟠 Reconnecting…':inv&&!kicked?'📣 Join your class':'Playing alone';if(S.mode==='solo'&&!S.back&&inv&&!kicked)n.className='pill inv';}
// keep the screen on: a sleeping teacher screen closes the room
let wake=null;async function keepAwake(){try{if(navigator.wakeLock&&!document.hidden)wake=await navigator.wakeLock.request('screen');}catch(e){}}
let hidT=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hidT=Date.now();return;}if(S.mode!=='teacher'&&S.mode!=='student')return;keepAwake();if(S.mode==='teacher'&&Date.now()-hidT>8000)toast('Keep this page open. Students are coming back, please wait a few seconds.',6000);});
function zoneNow(){if(run)return run.race&&run.race.online?'race':'run';if(dun)return 'dungeon';if(area)return area.k;if(home)return 'home';if(modalOpen)return S.zone==='run'?'hub':'arcade';for(const k in PLACES)if(k!=='hub'&&Math.hypot(me.position.x-PLACES[k].x,me.position.z-PLACES[k].z)<PLACES[k].r+2)return k;return 'hub';}
const r2=v=>Math.round(v*100)/100;
function sendMe(t,old){if(!conn||!conn.open||!me)return;const p=me.position;try{conn.send({t,old,l:[S.name,S.color,S.skin,S.hair,S.hairc,S.hat,S.trail],g:S.grade,x:r2(p.x),y:r2(p.y),z:r2(p.z),ry:r2(me.rotation.y),score:S.roundScore,rid:S.roundId,st:S.st,e:S.em.i,es:S.em.s,p:S.eq,zn:zoneNow(),rd:area&&area.k==='kart'?'kart':area&&(area.veh||(area.cut?'amb':''))||(riding?S.ride:'none'),ge:[S.armor,S.blaster],bi:raid?raid.id:lastB.id,bh:raid?raid.hits:lastB.h,bf:raid?raid.fail:lastB.f,br:raid?raid.rt:0,...playSend()});}catch(e){}}
let lastB={id:-1,h:0,f:0};
function applySnap(d){const c=d.c||{},was=S.roundOn;S.focus=['all'].concat(SUBJ).includes(c.f)?c.f:'all';S.tGrade=clamp(num(c.g)|0,0,7);S.tCalm=!!c.ca;{const v=clamp(num(c.sn)|0,0,2);if(v!==(S.tSnd||0)){S.tSnd=v;setVol();toast('Teacher set the sound: '+SNDN[v],1800);}}S.roundOn=!!c.on;S.left=num(c.left);if(c.rid!==S.roundId){if(S.roundId!==-1)toast('Round started! Get as many stars as you can.',3000);S.roundId=c.rid;S.roundScore=0;S.st=[0,0,0,0,0,0,0,0];}
 const L=(Array.isArray(d.p)?d.p:[]).filter(r=>Array.isArray(r)&&r.length>16).slice(0,40);playSnap(c,L);updateRemotes(L.filter(rowSeen),S.id);const top=L.slice().sort((a,b)=>num(b[12])-num(a[12])).slice(0,5);
 $('lb').classList.toggle('hide',!S.roundOn);$('lb').innerHTML='<b>Top players</b><br>'+top.map((r,i)=>(i+1)+'. '+esc(clean(r[1],14))+' ⭐'+num(r[12])).join('<br>');
 const pa=!!c.pa||(Array.isArray(c.pz)&&c.pz.includes(S.id));saveShut(c.sh);setBrk(c.bk);if(pa!==S.paused){classGate();S.paused=pa;$('pause').classList.toggle('hide',!S.paused);if(S.paused)closeModal();}
 if(c.gs!==S.gs){if(S.gs!==null){closeModal();goTo('hub');toast('Your teacher called everyone to the town.',3000);}S.gs=c.gs;}if(num(c.cm)!==S.cm){if(S.cm!==undefined){closeModal();goTo('calm');toast('🌿 Calm time! Your teacher brought everyone to Calm Island.',4500);}S.cm=num(c.cm);}if(c.mid!==S.mid){if(S.mid!==null)toast('📣 '+clean(c.mt,80),6000);S.mid=c.mid;}
 const b=Array.isArray(c.b)?c.b:null;if(b){if(b[3]&&b[0]!==lastB.id){lastB={id:b[0],h:0,f:0};closeModal();startRaid(num(b[1]),b[0],num(b[4]),num(b[5]));raid.max=num(b[2])||1;raid.sg=num(b[6]);raid.tc=num(b[9]);drawBoss();}if(raid&&raid.online&&raid.id===b[0]){lastB.h=raid.hits;lastB.f=raid.fail;raid.max=num(b[2])||1;raid.n1=num(b[8])||1;if(!raid.sig)raid.ch=num(b[7]);if(raid.on&&b[3]&&num(b[6])!==raid.sg&&raid.t>4){raid.sg=num(b[6]);raid.want=1;}if(num(b[9])!==raid.tc){raid.tc=num(b[9]);teamFx(b[10]);}if(raid.want&&raid.on&&!raid.sig&&!raid.fin&&!raid.dz&&raid.stun<=0){raid.want=0;startSig();}if(raid.on&&raid.hp!==b[1]){raid.hp=num(b[1]);shieldUp();drawBoss();}if(!b[3]&&raid.on){if(b[1]<=0)killBoss();else stopRaid();}}}
 if(was&&!S.roundOn&&top.length&&!S.paused){if(run)endRun();openModal('Round finished','#5b34c9');$('mBody').innerHTML='<div class="q">Your score: ⭐ '+S.roundScore+'</div><div style="font-size:23px;text-align:center;line-height:1.7;font-weight:600">'+top.slice(0,3).map((r,i)=>['🥇','🥈','🥉'][i]+' '+esc(clean(r[1],14))+' ⭐'+num(r[12])).join('<br>')+'</div><button class="big green" id="ok">Keep playing</button>';$('ok').onclick=closeModal;SND.win();}hud();}
function qInfo(){$('tqinfo').textContent=customQ.length+' of your own questions in use.';}
function shareQ(){Object.values(conns).forEach(sendQs);try{localStorage.setItem('abw_cq',JSON.stringify(customQ));}catch(e){}qInfo();}
$('tstart').onclick=()=>{if(round.on)return;round.id++;round.on=true;round.paused=false;round.left=clamp(+$('tmin').value||5,1,30)*60;Object.values(hostPlayers).forEach(p=>{p.score=0;p.st=[0,0,0,0,0,0,0,0];});toast('Round started!');};
$('tstop').onclick=()=>{round.on=false;round.left=0;toast('Round stopped');};
$('tpause').onclick=()=>{round.paused=!round.paused;$('tpause').textContent=round.paused?'▶ Resume class':'⏸ Pause class';};
$('tcalmgo').onclick=()=>{round.cm++;toast('🌿 Everyone is going to Calm Island.',3000);};$('tgather').onclick=()=>{round.gs++;toast('Everyone is called to the town');};
$('tboss').onclick=()=>{const b=round.boss;if(b&&b.on){b.on=false;return;}const n=Object.keys(hostPlayers).length;if(!n){toast('Wait until a student joins.');return;}Object.values(hostPlayers).forEach(p=>{p.bh=0;p.bf=0;p.br=0;p.brT=0;});const k=clamp(+$('tbossk').value|0,0,BOSSES.length-1),lv=clamp(+$('tlv').value|0,0,2),m=classHp(k,lv,Object.values(hostPlayers));setBoss(k);round.boss={k,lv,n,ch:0,sg:0,id:++round.bid,hp:m,max:m,on:true,gone:0};$('twatch').value='boss';toast('Boss raid started for '+n+(n===1?' student: ':' students: ')+Object.values(hostPlayers).map(p=>p.name).slice(0,8).join(', '),4000);};
$('tsend').onclick=()=>{round.mid++;round.mt=$('tmsg').value;toast('Sent');};$('tfocus').onchange=e=>S.focus=e.target.value;$('tgrade').onchange=e=>S.tGrade=+e.target.value;$('tsnd').onchange=e=>{round.snd=+e.target.value;toast('Student sound: '+SNDN[round.snd]);};$('tcalm').onchange=e=>round.calm=e.target.checked;$('tcsv').onclick=downloadCSV;
$('tqadd').onclick=()=>{let a=0,b=0;$('tq').value.split('\n').forEach(l=>{if(!l.trim())return;const p=l.split('|').map(x=>clean(x,90).trim()),q={s:(p[0]||'').toLowerCase(),q:p[1]||'',o:p.slice(2).filter(x=>x)};if(validQ(q)&&q.o.length>=3&&customQ.length<100){customQ.push(q);a++;}else b++;});$('tq').value='';shareQ();toast(a+' added'+(b?', '+b+' skipped (need 1 correct and 2 wrong answers)':''),3500);};
$('tqclear').onclick=()=>{customQ=[];shareQ();};

/* ---------- 17. PLAYER + CAMERA ---------- */
let me=null,petG=[],petK='';
const P={vx:0,vy:0,vz:0,air:false,jumps:0,coy:0,buf:0,g:null,fly:null},C={yaw:0,pitch:.36,dist:11.5,hold:0,snap:true,sh:0},keys={};
const shakeCam=v=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)C.sh=Math.max(C.sh,v);};
const lerpA=(a,b,t)=>{const d=((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI;return a+d*t;};
function remake(){const o=me,g=makeAvatar({name:'',color:S.color,skin:S.skin,hair:S.hair,hairc:S.hairc,hat:workHat()||S.hat,armor:S.armor,blaster:S.blaster});if(o){g.position.copy(o.position);g.rotation.copy(o.rotation);drop(o);}scene.add(g);me=g;if(area&&area.veh)setRide(me,area.veh);else if(riding)setRide(me,S.ride);}
function syncPets(){const k=S.eq.join();if(k===petK)return;petK=k;petG.forEach(drop);petG=S.eq.map(id=>{const p=makePet(id);p.position.copy(me.position);scene.add(p);return p;});}
function jump(){if(run){runKey('j');return;}P.buf=.14;}
function doJump(first){P.vy=(first?CFG.jump:CFG.jump2)*(1+pow('jump')*.5);P.air=true;P.coy=0;P.buf=0;P.jumps=first?1:2;me.userData.sq=-.5;first?SND.jump():SND.jump2();for(let i=0;i<6;i++){const a=Math.random()*TAU;puff(me.position.x,me.position.y+.2,me.position.z,0xffffff,{vx:Math.cos(a)*3,vz:Math.sin(a)*3,vy:1,life:.4,s:.24});}}
let joy={x:0,y:0},jumpQ=0;
function stepPlayer(dt,t){if(area&&area.drive){P.buf=0;$('act').classList.add('hide');stepPlayer.n=null;area.drive(dt,t);return;}const p=me.position,U=me.userData;let ix=0,iz=0;const can=!modalOpen&&!S.paused&&!cine&&!hsFreeze()&&!(raid&&(raid.sig||raid.fin))&&!(raid&&raid.stun>0);
 const fight=!!(raid&&raid.on)||!!(area&&area.room),tk=can?(keys.arrowright?1:0)-(keys.arrowleft?1:0):0; // LEFT / RIGHT arrows turn the view (no mouse needed). In a boss fight they step sideways to dodge.
 if(fight){ix+=tk;C.turn=0;}else{C.turn=(C.turn||0)+(tk*2.1-(C.turn||0))*Math.min(1,dt*9);if(Math.abs(C.turn)>.01){C.yaw-=C.turn*dt;C.hold=Math.max(C.hold,.15);}}
 if(can){if(keys.a)ix--;if(keys.d)ix++;if(keys.w||keys.arrowup)iz--;if(keys.s||keys.arrowdown)iz++;ix+=joy.x;iz+=joy.y;}const tg=tapDir(dt,Math.hypot(ix,iz)>.1||!can);
 const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L;}const c=Math.cos(C.yaw),s=Math.sin(C.yaw),sm=CFG.speed*rideMul()*(1+pow('speed'))*(raid&&raid.slow&&!P.air?.42:1),wx=(tg?tg.x:ix*c+iz*s)*sm,wz=(tg?tg.z:-ix*s+iz*c)*sm,ac=Math.min(1,dt*(P.air?6:14)*(raid&&raid.on&&TRAITS[raid.k].ice&&!calm()?.17:1));
 if(P.fly){P.vx=P.fly.vx;P.vz=P.fly.vz;puff(p.x,p.y+1,p.z,pick(PARTY),{g:1,life:1,s:.35});}else{P.vx+=(wx-P.vx)*ac;P.vz+=(wz-P.vz)*ac;}
 // the camera turns slowly by itself, so arrow keys are enough to play
 if(L>.1&&C.hold<=0&&iz<.5)C.yaw-=ix*dt*1.15;
 P.buf-=dt;P.coy-=dt;if(P.buf>0&&can&&!P.fly){if(!P.air||P.coy>0)doJump(true);else if(P.jumps<((riding&&S.ride==='dragon'?5:2)+pow('triple'))){const n=P.jumps;doJump(false);P.jumps=n+1;}}
 if(P.g&&!P.air){p.x+=P.g.dx;p.y+=P.g.dy;p.z+=P.g.dz;}
 p.x+=P.vx*dt;p.z+=P.vz*dt;const oy=p.y;P.vy-=CFG.gravity*(ev&&ev.k==='moon'&&!busy()?.45:pow('moon')&&!run?.62:1)*dt;if(P.vy<-7&&pow('glide'))P.vy=-7;if(riding&&S.ride==='cloud'&&P.vy<-5)P.vy=-5;p.y+=P.vy*dt;if(dun)dunMove(p);
 if(!P.fly)for(const w of walls){if(p.y>w.y-.3||(w.y0&&p.y<w.y0-1.5)||(w.boss&&!raid))continue;const dx=p.x-w.x,dz=p.z-w.z,d=Math.hypot(dx,dz),R=w.r+.45;if(d<R&&d>1e-4){p.x=w.x+dx/d*R;p.z=w.z+dz/d*R;}}
 if(raid&&raid.on){const dx=p.x-BB.x,dz=p.z-BB.z,d=Math.hypot(dx,dz);if(d>22.6){p.x=BB.x+dx/d*22.6;p.z=BB.z+dz/d*22.6;}} // stay inside the arena
 const g=P.fly&&P.vy>0?null:groundAt(p.x,p.z,oy);
 if(g&&P.vy<=0&&p.y<=g.y+(P.air?0:.3)){const hard=P.air&&P.vy<-7,was=P.g;p.y=g.y;const landed=P.air;P.vy=0;P.air=false;P.jumps=0;P.coy=.12;P.g=g;if(P.fly){P.fly=null;burst(p.x,.3,p.z,PARTY,50,9);}
  if(landed&&hard){U.sq=.8;SND.land();for(let i=0;i<7;i++){const a=i/7*TAU;puff(p.x,p.y+.15,p.z,0xffffff,{vx:Math.cos(a)*4,vz:Math.sin(a)*4,vy:1,life:.4,s:.26});}}if(landed||was!==g)towerLand(g);}
 else{if(!P.air){P.air=true;P.jumps=1;P.coy=.12;}P.g=null;}
 // fell off? go back to the last safe place
 const cp=tw.cp;if((cp&&(p.y<cp.y-6.5||(!P.air&&p.y<.3))&&!P.fly&&Math.hypot(p.x-TT.x,p.z-TT.z)<34)||p.y<-24){const k=cp&&!P.fly?cp:null;burst(p.x,p.y+1,p.z,0xffffff,16,6);if(k){p.set(k.x,k.y+.6,k.z);if(!tw.tip){tw.tip=1;toast('Back to your level! Use the Map to leave the tower.',2600);}}else{let b='hub',bd=1e9;for(const q in PLACES){const d=Math.hypot(p.x-PLACES[q].x,p.z-PLACES[q].z)-PLACES[q].r;if(d<bd){bd=d;b=q;}}p.set(SPOT[b][0],1,SPOT[b][1]);}P.vx=P.vz=0;P.vy=0;P.fly=null;C.snap=p.distanceTo(cam.position)>40;SND.hurt();}
 if(cp&&(Math.hypot(p.x-TT.x,p.z-TT.z)>27)&&!P.fly)towerReset();
 const sp=Math.hypot(P.vx,P.vz);if(L>.05)me.rotation.y=lerpA(me.rotation.y,Math.atan2(P.vx,P.vz),Math.min(1,dt*13));animAvatar(me,t,dt,riding||(area&&area.veh)?0:sp,P.air&&!riding&&!(area&&area.veh),P.vy);animRide(me,t);if(riding&&(raid||tw.cp))rideOff();if(raid&&raid.stun>0){U.b.rotation.x=1.2;U.b.position.y=-.3;}
 if(sp>4&&!P.air&&Math.random()<dt*9)puff(p.x,p.y+.15,p.z,0xffffff,{vy:1.2,g:2,life:.45,s:.2});
 const T=TRAILS.find(q=>q[0]===S.trail);if(T[3].length&&(sp>2||P.air)&&Math.random()<dt*42)puff(p.x+(Math.random()-.5)*.7,p.y+.5+Math.random()*1.2,p.z+(Math.random()-.5)*.7,S.trail==='rainbow'?T[3][Math.floor(t*9)%5]:pick(T[3]),{vy:.8,g:-.5,life:.9,s:.27});
 // coins and things to use
 for(const o of coins)if(o.t<=0&&Math.abs(p.y+1.1-o.y)<1.7&&Math.hypot(p.x-o.x,p.z-o.z)<1.4+pow('magnet')){o.t=30;o.g.visible=false;S.coins+=2;hud();save();SND.coin();burst(o.x,o.y,o.z,0xffd23f,9,5);qAdd('coin',1);}
 let near=null,nl='';if(can&&!P.air)for(const q of inter)if(p.y<1.5&&Math.hypot(p.x-q.x,p.z-q.z)<q.r){const l=q.label();if(l){near=q;nl=l;break;}}
 if(near!==stepPlayer.n||nl!==stepPlayer.l){stepPlayer.n=near;stepPlayer.l=nl;$('act').classList.toggle('hide',!near);if(near)$('act').innerHTML='<kbd>E</kbd>'+esc(nl);}}
function useAct(){if(S.paused)return;if(run){runKey('j');return;}const n=stepPlayer.n;if(n&&!modalOpen&&!cine&&n.label())n.fn();}
function follow(list,p,ry,dt,t){list.forEach((q,i)=>{const a=ry+Math.PI+(i-(list.length-1)/2)*.85,r=2.3+(i%2)*.3,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,d=Math.hypot(x-q.position.x,z-q.position.z);if(d>14)q.position.set(x,p.y,z);const k=Math.min(1,dt*6.5);q.position.x+=(x-q.position.x)*k;q.position.z+=(z-q.position.z)*k;q.position.y+=(p.y-q.position.y)*Math.min(1,dt*9);const mv=d>.5;q.rotation.y=lerpA(q.rotation.y,mv?Math.atan2(x-q.position.x,z-q.position.z):ry,Math.min(1,dt*8));animPet(q,t+i*.7,mv);});}
const camT=new THREE.Vector3(),camP=new THREE.Vector3();
function stepCam(dt,t){C.hold-=dt;C.sh=Math.max(0,C.sh-dt*1.6);let fov=58;const p=me.position;
 if(S.mode==='menu'){const a=.18+Math.sin(t*.25)*.14;camT.set(p.x+(innerWidth>900?2.3:0),1.9+(innerWidth>900?0:-1.7),p.z);camP.set(p.x+Math.sin(a)*8.4,3,p.z+Math.cos(a)*8.4);}
 else if(S.mode==='teacher'){const q=PLACES[$('twatch').value]||PLACES.hub,up=$('twatch').value==='tower'?22:0;camT.set(q.x-(innerWidth>900?6:0),up,q.z);camP.set(camT.x+Math.sin(C.yaw)*Math.cos(C.pitch)*C.dist,up+Math.sin(C.pitch)*C.dist,camT.z+Math.cos(C.yaw)*Math.cos(C.pitch)*C.dist);}
 else if(run){camT.set(p.x*.55,2.6+p.y*.25,p.z-9);camP.set(p.x*.55,6+p.y*.2,p.z+9.5);fov=calm()?60:70;}
 else if(cine){const n=nests[cine.i];camT.set(n.x,2.6,n.z);camP.set(n.x+7.5-cine.t*.3,4.1,n.z+1.2);}
 else if(raid&&raid.on&&raid.sig){const s=raid.sig,z=raid.B.size,c=Math.cos(s.a),n=Math.sin(s.a);if(s.ph==='intro'){const k=Math.min(1,s.t/2.6);camT.set(BB.x,(8+k*4)*z,BB.z);camP.set(BB.x+(c-n*(.7-k))*(19-k*3)*z,2.5+k*3,BB.z+(n+c*(.7-k))*(19-k*3)*z);fov=62;}else{camT.set(BB.x,6*z,BB.z);camP.set(p.x+c*8-n*3.2,p.y+4.4,p.z+n*8+c*3.2);fov=66;}}
 else if(raid&&raid.on&&raid.fin){const f=raid.fin,z=raid.B.size,c=Math.cos(f.a),n=Math.sin(f.a);if(f.t<1.1&&f.F[1]!=='bolt'&&f.F[1]!=='gal'){camT.set(f.x,3.6,f.z);camP.set(f.x-c*9-n*4,2.2,f.z-n*9+c*4);}else{camT.set(BB.x,(f.t<1.1?14:7)*z,BB.z);camP.set(BB.x+(c-n*.75)*17,4.5,BB.z+(n+c*.75)*17);}fov=58+z*8;}
 else if(raid&&raid.on&&raid.t<2.2){{const z=raid.B.size;camT.set(BB.x,6.5*z,BB.z);camP.set(BB.x+Math.sin(raid.t*.5)*7,4.5+raid.t,BB.z+21*z);}}
 else if(area&&area.cam)fov=area.cam(dt,t)||62;
 else{const far=area&&area.far?area.far:home&&home.in?.82:raid&&raid.on?1.55:tw.cp?1.2:1,pt=raid&&raid.on?.42:C.pitch,ds=C.dist*far;camT.set(p.x,p.y+2.3,p.z);if(raid&&raid.on){camT.x+=(BB.x-p.x)*.25;camT.z+=(BB.z-p.z)*.25;camT.y+=1.5;if(C.hold<=0){C.yaw=lerpA(C.yaw,Math.atan2(p.x-BB.x,p.z-BB.z),Math.min(1,dt*2));}}
  camP.set(p.x+Math.sin(C.yaw)*Math.cos(pt)*ds,p.y+2+Math.sin(pt)*ds,p.z+Math.cos(C.yaw)*Math.cos(pt)*ds);if(P.fly)fov=72;}
 const k=C.snap?1:Math.min(1,dt*(run?14:9));cam.position.lerp(camP,k);if(C.snap||!C.look)C.look=camT.clone();else C.look.lerp(camT,Math.min(1,k*1.25));C.snap=false;cam.lookAt(C.look);
 if(C.sh>0){cam.position.x+=(Math.random()-.5)*C.sh*.7;cam.position.y+=(Math.random()-.5)*C.sh*.7;}if(Math.abs(cam.fov-fov)>.1){cam.fov+=(fov-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix();}
 const q=S.mode==='teacher'?camT:p;sun.target.position.set(q.x,q.y,q.z);sun.position.set(q.x+36,q.y+72,q.z-(run?-20:34));sky.position.copy(cam.position);}
// the yellow arrow at your feet that points to the first quest
const arrow=new THREE.Group();{const m=M(0xffc21a,{glow:.5}),a=mesh(cone(.34,.75,4),m,0,0,.35,arrow,false);a.rotation.x=Math.PI/2;a.scale.z=.35;mesh(rbox(.26,.1,.6,.04),m,0,0,-.25,arrow,false);scene.add(arrow);}
function stepArrow(t){const q=S.quests[0];let show=S.mode!=='menu'&&S.mode!=='teacher'&&!run&&!dun&&!home&&!area&&!raid&&!cine&&!Qn&&!calmZ&&(q||storyAt());if(hs&&hs.on){show=hs.radar>0&&hs.near&&remotes[hs.near];if(show){const g=remotes[hs.near].g.position,a=Math.atan2(g.x-me.position.x,g.z-me.position.z);arrow.position.set(me.position.x+Math.sin(a)*2,.6,me.position.z+Math.cos(a)*2);arrow.rotation.y=a;}arrow.visible=!!show;return;}if(show){const s=storyAt()||{tower:[52,-52],boss:[BB.x,BB.z+15],garden:[GP.x,GP.z],eggs:[-83.9,0],temple:[-60,-60],run:[-8.2,-16.4],arcade:[-13.2,9],home:[8,-15.6]}[QUESTS[q.k][3]];if(!s)show=false;else{const dx=s[0]-me.position.x,dz=s[1]-me.position.z;if(Math.hypot(dx,dz)<5)show=false;else{const a=Math.atan2(dx,dz),r=1.9+Math.sin(t*5)*.2;arrow.position.set(me.position.x+Math.sin(a)*r,me.position.y+.35,me.position.z+Math.cos(a)*r);arrow.rotation.y=a;}}}arrow.visible=!!show;}

/* ---------- 18. MAIN LOOP + MENU ---------- */
let clock=0,last=0,fpsT=0,fpsN=0;
function step(dt){clock+=dt;stepLock();const t=clock;swayU.value=t;
 if(!S.paused){if(run)stepRun(dt,t);else{if(world.visible)ticks.forEach(f=>f(dt,t));stepTower(dt,t);
   if(S.mode==='solo'||S.mode==='student'){stepPlayer(dt,t);if(cine)stepCine(dt,t);stepOrbs(t);stepRaid(dt,t);if(dun)stepDun(dt,t);if(area)area.step(dt,t);stepSkills(dt);stepCore(dt);if(home)stepHome(dt,t);stepPlay(dt);stepMyth(dt);stepBreak(dt);stepEvents(dt,t);}else{animAvatar(me,t,dt,0,false,0);if(S.mode==='menu')me.rotation.y=.2;}
   if(S.mode==='teacher'){bossM.position.y+=((round.boss&&round.boss.on?0:-5.6)-bossM.position.y)*dt*2;if(bossM.userData.anim)bossM.userData.anim(t);}
   coins.forEach(o=>{if(o.t>0){o.t-=dt;if(o.t<=0)o.g.visible=true;}else{o.g.rotation.y+=dt*2.6;o.g.position.y=o.y+Math.sin(t*2.5+o.x)*.14;}});}
  follow(petG,me.position,me.rotation.y,dt,t);stepParts(dt);}
 for(const id in remotes){const o=remotes[id],g=o.g,dx=o.x-g.position.x,dz=o.z-g.position.z,dy=o.y-g.position.y,k=Math.min(1,dt*10);if(Math.hypot(dx,dz)>25)g.position.set(o.x,o.y,o.z);else{g.position.x+=dx*k;g.position.y+=dy*k;g.position.z+=dz*k;}g.rotation.y=lerpA(g.rotation.y,o.ry,k);const sp=Math.hypot(dx,dz)*10;o.v+=(sp-o.v)*.2;const gr=groundAt(o.x,o.z,o.y+.2),air=!gr||o.y-gr.y>.45;{const rd=g.userData.ride;animAvatar(g,t,dt,o.v>1&&!rd?o.v:0,air&&!rd,dy);animRide(g,t);}follow(o.pets,g.position,g.rotation.y,dt,t);{const v=!run||!!run.race;g.visible=v;o.pets.forEach(p=>p.visible=v);}}
 {const eg=!!orbC&&!cine&&orbC.egg;nests.forEach(n=>n.g.visible=!eg);}
 stepArrow(t);stepCam(dt,t);}
function frame(n){const dt=Math.min(.05,(n-last)/1000||.016);
 // if the laptop is slow, lower the picture quality by itself
 if(!document.hidden&&n-last<1000){fpsT+=n-last;fpsN++;if(fpsN>=90){const f=1000*fpsN/fpsT;if(f<32&&quality>0)setQ(quality-1);fpsT=fpsN=0;}}else fpsT=fpsN=0;
 last=n;if(!remoteOn){step(dt);renderer.render(scene,cam);}requestAnimationFrame(frame);}
addEventListener('keydown',e=>{const T=e.target.tagName;if(T==='INPUT'||T==='TEXTAREA'||T==='SELECT')return;const k=e.key.toLowerCase();if(k==='escape'&&modalOpen&&$('mClose')){closeModal();return;}if(modalOpen||S.mode==='menu'||S.mode==='teacher')return;
 if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(e.repeat)return;keys[k]=true;audio();if(run){if(k==='arrowleft'||k==='a')runKey('l');if(k==='arrowright'||k==='d')runKey('r');if(k===' '||k==='arrowup'||k==='w')runKey('j');return;}if(k===' ')jump();if(k==='e'||k==='enter')useAct();if(raid&&raid.sig){if(k>='1'&&k<='3')sigAnswer(+k-1);if(k==='4')usePotion('time');if(k==='5')usePotion('hint');return;}if(raid&&raid.on&&k>='1'&&k<='5'){usePotion(POTS[+k-1][0]);return;}if(home&&home.edit&&['e','r','f','z','x'].includes(k)){decoKey({z:'p',x:'n'}[k]||k);return;}if(k>='1'&&k<='5')emote(+k-1);if(k==='m')openMap();if(k==='r')toggleRide();if(k==='q')throwNow();if(k==='g')danceNow();if(k==='f'){if(raid)fightKey();else hsKey();}if(k==='z'||k==='x'||k==='c')petPower('zxc'.indexOf(k));});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
document.addEventListener('click',e=>{audio();if(AC&&AC.state==='suspended')AC.resume();const b=e.target.closest&&e.target.closest('button');if(b&&!modalOpen&&S.mode!=='menu'&&S.mode!=='teacher')b.blur();});
// CLICK TO LOOK: click the game once, then just move the mouse. Esc or right click gives the pointer back.
// The pointer also comes back by itself for windows, boss questions and decorating, and locks again afterwards.
const ML={auto:false,own:false,ask:0};
const isLock=()=>document.pointerLockElement===canvas;
const lockOk=()=>S.lock&&!S.tapw&&me&&(S.mode==='solo'||S.mode==='student')&&!modalOpen&&!S.paused&&!cine&&!run&&!(raid&&raid.sig)&&!(home&&(home.edit||home.visit));
function askLock(){if(!canvas.requestPointerLock||isLock())return;ML.ask=clock;try{const r=canvas.requestPointerLock();if(r&&r.catch)r.catch(()=>{});}catch(e){}} // if the browser says no, hold and drag still works
function freeLock(back){ML.auto=back;if(isLock()){ML.own=true;document.exitPointerLock();}}
document.addEventListener('pointerlockchange',()=>{const on=isLock();if(on)ML.auto=false;ML.own=false;$('lockTip').classList.toggle('hide',!on);});
document.addEventListener('mousemove',e=>{if(!isLock()||!lockOk())return;C.yaw-=clamp(e.movementX||0,-80,80)*.0026;C.pitch=clamp(C.pitch+clamp(e.movementY||0,-80,80)*.0016,.08,1.25);C.hold=Math.max(C.hold,raid&&raid.on?.5:1.2);});
function stepLock(){const ok=lockOk();if(isLock()&&!ok)freeLock(true);else if(!isLock()&&ML.auto&&ok&&clock-ML.ask>.5)askLock();}
canvas.addEventListener('contextmenu',e=>{e.preventDefault();freeLock(false);});
document.addEventListener('mousedown',e=>{if(e.button===2&&isLock())freeLock(false);});
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&lockOk())askLock();});
{let dr=null;canvas.addEventListener('pointerdown',e=>{dr={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,done:false,t:performance.now(),b:e.button};if(!isLock())try{canvas.setPointerCapture(e.pointerId);}catch(x){}});
 canvas.addEventListener('pointermove',e=>{if(!dr)return;if(run){const dx=e.clientX-dr.sx,dy=e.clientY-dr.sy;if(!dr.done&&(Math.abs(dx)>36||dy<-36)){dr.done=true;runKey(Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):'j');}return;}C.yaw-=clamp(e.clientX-dr.x,-50,50)*.0045;C.pitch=clamp(C.pitch+clamp(e.clientY-dr.y,-50,50)*.0022,.08,1.25);C.hold=1.6;dr.x=e.clientX;dr.y=e.clientY;});
 const up=e=>{if(dr&&run&&!dr.done)runKey('j');else if(dr&&!run&&!dr.b&&performance.now()-dr.t<450&&Math.hypot(e.clientX-dr.sx,e.clientY-dr.sy)<12)tapWalk(e.clientX,e.clientY);dr=null;};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',()=>dr=null);canvas.addEventListener('wheel',e=>{C.dist=clamp(C.dist+e.deltaY*.012,6,S.mode==='teacher'?90:20);},{passive:true});
 const j=$('joy'),k=$('knob');let on=false;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-65)/48,y=(e.clientY-r.top-65)/48;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}joy={x,y};k.style.transform=`translate(${x*34}px,${y*34}px)`;};
 j.addEventListener('pointerdown',e=>{on=true;j.setPointerCapture(e.pointerId);mv(e);if(run)runKey(joy.x<-.3?'l':joy.x>.3?'r':'');});j.addEventListener('pointermove',e=>on&&mv(e));const end=()=>{on=false;joy={x:0,y:0};k.style.transform='';};j.addEventListener('pointerup',end);j.addEventListener('pointercancel',end);
 $('bJump').addEventListener('pointerdown',e=>{e.preventDefault();audio();jump();});}
function emote(i){if(!me||S.paused||run)return;S.em={i,s:S.em.s+1};showEmote(me,i);me.userData.happy=1.5;SND.pop();}
function enter(){setTimeout(netBadge,0);document.body.classList.add('play');['menu','logo'].forEach(k=>$(k).classList.add('hide'));['hud','tools','side','emotes','fun'].forEach(k=>$(k).classList.remove('hide'));remake();petK='';syncPets();me.position.set((Math.random()-.5)*5,0,14);C.yaw=0;P.vy=0;fillQuests();drawQuests();hud();drawPlots();rideBtn();growCalm();setBoss(Math.min(S.beat,BOSSES.length-1));buildStory();
 toast('Follow the yellow arrow!',4200);setTimeout(greet,1500);}
function menuInit(){me=null;remake();me.position.set(0,0,14);$('iName').value=S.name==='Player'?'':S.name;$('iGrade').value=String(S.grade);document.body.classList.toggle('bigtext',S.big);
 const sw=(list,id,key)=>list.forEach((c,i)=>{const b=document.createElement('button');b.className='sw'+(c===S[key]?' on':'');b.setAttribute('aria-label',id+' '+(i+1));b.style.background='#'+c.toString(16).padStart(6,'0');b.onclick=()=>{S[key]=c;[...$(id).children].forEach(x=>x.classList.toggle('on',x===b));remake();me.userData.happy=1;};$(id).appendChild(b);});
 sw(COLORS,'swatches','color');sw(SKINS,'skins','skin');sw(HAIRC,'hairc','hairc');HAIRS.forEach((h,i)=>{const b=document.createElement('button');b.className='ch '+(S.hair===i?'on':'plain');b.textContent=h;b.onclick=()=>{S.hair=i;[...$('hairs').children].forEach(x=>x.className='ch '+(x===b?'on':'plain'));remake();};$('hairs').appendChild(b);});
 EMOTES.forEach((e,i)=>{const b=document.createElement('button');b.textContent=e;b.setAttribute('aria-label','Emote '+(i+1));b.onclick=()=>emote(i);$('emotes').appendChild(b);});
 const read=()=>{S.name=clean($('iName').value.trim(),14)||'Player';S.grade=+$('iGrade').value;save();};
 $('bSolo').onclick=()=>{read();killPeer(peer);S.mode='solo';enter();hqTry=0;hqCall();};$('bJoin').onclick=()=>{read();joinRoom($('iCode').value);};$('iCode').onkeydown=e=>{if(e.key==='Enter')$('bJoin').click();};
 // teacher link (?teacher): hide the student card and ask for the PIN. Only the scrambled PIN (hash) is in this public code.
 if(TEACH){$('stuOnly').classList.add('hide');$('teachOnly').classList.remove('hide');}
 let bad=0,waitTo=0;$('teachOnly').onsubmit=async e=>{e.preventDefault();if(!TEACH||S.mode!=='menu')return;const now=Date.now(),say=t=>$('menuMsg').textContent=t;if(now<waitTo){say('Too many tries. Please wait '+Math.ceil((waitTo-now)/1000)+' seconds.');return;}
  if(!window.crypto||!crypto.subtle){say('Please open the normal https website link.');return;}
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('abw-teacher-'+$('iPin').value.trim())))].map(v=>v.toString(16).padStart(2,'0')).join('');
  if(h!==CFG.pinHash){$('iPin').value='';if(++bad>=5){bad=0;waitTo=Date.now()+30000;}say('Wrong PIN. Try again.');return;}
  if(S.mode!=='menu')return;$('iPin').value='';say('');read();if(askRemote.b)return;askRemote.b=true;askRemote(()=>{askRemote.b=false;startTeacher();});};
 const ok=f=>()=>{if(hs&&hs.on){toast('Finish hide and seek first!');return;}if(!modalOpen&&!S.paused&&!cine&&!run)f();else if(run)toast('Finish your run first!');};$('bMap').onclick=ok(openMap);$('bPets').onclick=ok(openPets);$('bSet').onclick=ok(openSettings);$('act').onclick=useAct;$('bRide').onclick=toggleRide;addEventListener('pagehide',saveNow);}
load();setQ(2);menuInit();
steady(hqCall,2000);steady(()=>{if(S.mode==='solo'&&restLeft())soloGate();},1000);checkLink();
if(window.ABW_TEST)window.__abw={ev:s=>eval(s),S,P,C,G:()=>({me,run,raid,orbs,orbC,cine,Qn,dun,ev,tw,modalOpen,remotes}),step,render:()=>renderer.render(scene,cam),keys,jump,runKey,useAct,goTo,startRun,startRaid,plats,round,hostPlayers,pickQ,openShop,openPets,openBosses,usePotion,startHome,decoKey,setEdit,seasonNow,seasonsNow,SEASONS,FURN,H:()=>home,startSig,sigAnswer,classHp,setBoss,BOSSES,ATK,greet,C,findWay,stepBreak,tapWalk,goal:()=>goal,inter,orbsL:()=>orbs,scrPos:(x,y,z)=>{const v=new THREE.Vector3(x,y,z).project(cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,v.z];},use,startRest,packSave,openPack,openMiss,noteMiss,KEEP,pickQ,genQ,mathX,MATHX,BANK,GEN,WORDS,SPELL,picture,freePics,goIn,useHouse,fixHome,cosyStars,pow,PETS,MYTH,FURN,HOUSES,hatch,oddsNow,INSIDE,ACT,giveFx,SFX,SND,muted,useAC:c=>{AC=c;nBuf=null;master=c.createDynamicsCompressor();volG=c.createGain();master.connect(volG);volG.connect(c.destination);},startRace,danceNow,throwNow,hsKey,ball:fball,HS:()=>hs,snow,info:()=>renderer.info.render,world,startDun,toggleRide,setEv:k=>{evT=k},inter,setQ}; // used only by our automatic tests
else requestAnimationFrame(frame);
if(document.fonts&&document.fonts.load)document.fonts.load('600 40px Fredoka').catch(()=>{});
})();
