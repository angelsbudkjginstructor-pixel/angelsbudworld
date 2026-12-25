
/* ---------- 15X. TWO DEVICES, ONE CLASS (v18): the phone can control the class that runs on the laptop ----------
   The LAPTOP (host) runs the class room. The PHONE (remote) shows a copy of the teacher panel. A tap on the phone is sent to the laptop, and the laptop does it.
   Safety: 1) the phone needs the teacher PIN, 2) the first time it also needs a link code that is shown on the laptop for 5 minutes,
   3) after that both devices keep a secret key and check each other every time (the key itself is never sent again),
   4) the laptop only accepts buttons and choices of the teacher panel, and the phone removes everything except simple text and buttons. */
const RMAXTRY=5,REM={}; // REM = linked phones that are connected now (laptop side)
const rget=k=>{try{const a=JSON.parse(localStorage.getItem(k)||'[]');return (Array.isArray(a)?a:[]).filter(x=>x&&/^[a-f0-9]{16}$/.test(x.id)&&/^[a-f0-9]{64}$/.test(x.key)).slice(-6);}catch(e){return [];}},rput=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a.slice(-6)));}catch(e){}};
const rhex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(v=>v.toString(16).padStart(2,'0')).join('');
async function sign(key,msg){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return [...new Uint8Array(await crypto.subtle.sign('HMAC',k,new TextEncoder().encode(msg)))].map(v=>v.toString(16).padStart(2,'0')).join('');}
let remoteOn=false; // true on the phone while it works as a remote control
// ----- LAPTOP SIDE -----
let lk=null; // the link code now: {c: code, t: end time, n: wrong tries}
function drawLink(){const E=$('trem');if(!E||!TEACH||remoteOn)return;const n=Object.values(REM).filter(r=>r.ok).length,on=lk&&lk.t>Date.now();if(lk&&!on)lk=null;$('tremN').textContent='📱 Use my phone too'+(n?' ('+n+' connected)':'');
 setHtml(E,on?`<small>On your phone, open the teacher link, type your PIN, tap <b>Control this class</b>, then type this code:</small><div class="code">${lk.c}</div><small>It works for ${Math.max(1,Math.ceil((lk.t-Date.now())/60000))} more minute(s). Keep it away from students.</small>`:`<small>${rget('abw_pair').length?'Phones that you linked before connect again without a code.':'Control this same class from your phone or another laptop.'}</small>`);$('tlink').textContent=on?'Stop the code':'Show a link code';$('tunlink').classList.toggle('hide',!rget('abw_pair').length);}
$('tlink').onclick=()=>{if(remoteOn)return;lk=lk?null:{c:String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000),t:Date.now()+300000,n:0};drawLink();};
$('tunlink').onclick=()=>{if(remoteOn)return;rput('abw_pair',[]);Object.values(REM).forEach(r=>{try{r.c.close();}catch(e){}});lk=null;drawLink();toast('All linked phones were removed.');};
// returns true when the message was for the remote control
function hostRemote(c,d){if(!d||typeof d.t!=='string'||d.t[0]!=='r')return false;const r=REM[c.peer],say=m=>{try{c.send(m);}catch(e){}};
 if(d.t==='rhi'){if(Object.keys(REM).length>=12&&!r)return true;const q=REM[c.peer]={c,ok:false,nh:rhex(16),np:String(d.n).slice(0,64),id:'',last:'',t:Date.now()};const p=rget('abw_pair').find(x=>x.id===String(d.id));
  if(p){q.id=p.id;sign(p.key,'host'+q.np).then(m=>say({t:'rch',n:q.nh,m}));}else say({t:'rnew'});c.on('close',()=>{if(REM[c.peer]===q){delete REM[c.peer];drawLink();}});return true;}
 if(!r)return true;r.t=Date.now();
 if(d.t==='rau'){const p=rget('abw_pair').find(x=>x.id===r.id);if(!p){say({t:'rnew'});return true;}sign(p.key,'phone'+r.nh).then(m=>{if(m===d.m)linkOk(r,say);else say({t:'rnew'});});return true;}
 if(d.t==='rcode'){if(!lk||lk.t<Date.now()){say({t:'rbad',m:'There is no link code now. Tap "Show a link code" on the laptop.'});return true;}if(String(d.c)!==lk.c){if(++lk.n>=RMAXTRY){lk=null;drawLink();}say({t:'rbad',m:lk?'That code is not right. Look at the laptop again.':'Too many tries. Make a new code on the laptop.'});return true;}
  const p={id:rhex(8),key:rhex(32)};rput('abw_pair',rget('abw_pair').concat(p));lk=null;r.id=p.id;say({t:'rkey',id:p.id,key:p.key});linkOk(r,say);return true;}
 if(r.ok&&d.t==='rdo')doRemote(d);return true;}
function linkOk(r,say){r.ok=true;r.last='';say({t:'rok'});drawLink();toast('📱 Your phone is connected.',3000);remoteTick();}
const RNO=['tcsv','tlink','tunlink'],rEl=id=>{const e=typeof id==='string'&&/^[a-z0-9]{2,12}$/.test(id)&&$(id);return e&&$('tpanel').contains(e)&&!RNO.includes(id)?e:null;};
const lvSig=l=>JSON.stringify([l.g,l.q,l.n]);
function doRemote(d){if(d.k==='click'){const e=rEl(d.id);if(e&&e.tagName==='BUTTON')e.click();}
 else if(d.k==='set'){const e=rEl(d.id);if(!e||!/^(SELECT|INPUT|TEXTAREA)$/.test(e.tagName))return;if(e.type==='checkbox')e.checked=!!d.v;else{const v=String(d.v).slice(0,6000);if(e.tagName==='SELECT'&&![...e.options].some(o=>o.value===v))return;e.value=v;}e.dispatchEvent(new Event('change',{bubbles:true}));}
 else if(d.k==='row'&&['tlist','tsolo'].includes(d.c)&&['h','x','v','b'].includes(d.a)){const b=[...$(d.c).querySelectorAll('[data-'+d.a+']')].find(x=>x.dataset[d.a]===String(d.v));if(b)b.dispatchEvent(new Event('pointerdown',{bubbles:true,cancelable:true}));}
 else if(d.k==='lv'&&['y','n','x'].includes(d.a)){const l=(d.a==='x'?okL:wait).find(x=>x.i===String(d.i));if(!l||lvSig(l)!==String(d.s)){toast('That level changed. Please look at it again.');return;} // never approve something that was not seen on the phone
  const b=$('tstl').querySelector(`[data-l="${l.i}"][data-ok="${d.a==='x'?1:0}"] [data-k="${d.a}"]`);if(b)b.click();}
 drawTeacher();setTimeout(remoteTick,60);}
function panelState(){const v={},b={};$('tpanel').querySelectorAll('select[id],input[id]').forEach(e=>v[e.id]=e.type==='checkbox'?e.checked:e.value);$('tpanel').querySelectorAll('button[id]').forEach(e=>{if(!RNO.includes(e.id))b[e.id]=[e.textContent,e.className];});const T=$('toast');
 return {t:'rst',v,b,code:$('tcode').textContent,list:$('tlist').innerHTML,solo:$('tsolo').innerHTML,sn:$('tsoloN').textContent,qi:$('tqinfo').textContent,w:wait,k:okL,m:T.classList.contains('hide')?'':T.textContent};}
function remoteTick(){if(S.mode!=='teacher')return;const L=Object.values(REM);L.forEach(r=>{if(!r.ok&&Date.now()-r.t>120000){try{r.c.close();}catch(e){}delete REM[r.c.peer];}});const A=L.filter(r=>r.ok&&r.c.open);if(!A.length)return;const s=panelState(),j=JSON.stringify(s),now=Date.now();A.forEach(r=>{try{if(r.last!==j){r.last=j;r.at=now;r.c.send(s);}else if(now-r.at>2500){r.at=now;r.c.send({t:'rpi'});}}catch(e){}});}
if(TEACH)steady(()=>{if(remoteOn)return;remoteTick();if(S.mode==='teacher'&&++remoteTick.n%8===0)drawLink();},500);remoteTick.n=0;drawLink();
// ----- PHONE SIDE -----
let rp=null,rc=null,rSeen=0,rNonce='',rToast='',rStop=false,rState='';
const rMsg=t=>$('menuMsg').textContent=t;
// after the right PIN: is a class already open on another device?
function askRemote(start){if(typeof Peer==='undefined'||!window.crypto||!crypto.subtle){start();return;}rMsg('Checking your other devices…');let done=false;const go=()=>{if(done)return;done=true;clearTimeout(tm);rClose();rMsg('');start();},tm=setTimeout(go,14000);
 rOpen(()=>{if(done)return;done=true;clearTimeout(tm);rMsg('');rChoose(start);},go);}
function rClose(){const p=rp,c=rc;rp=rc=null;if(c&&c.ws)c.close();killPeer(p);}
function rOpen(ready,fail){rClose();const p=rp=new Peer(undefined,PEER_OPTS);p.on('error',e=>{if(p!==rp)return;if(e.type==='peer-unavailable'&&p.dialStop)p.dialStop();if(fail)fail();});p.on('open',()=>{if(p!==rp||p.dialStop)return;dial(p,HQ,c=>{if(p!==rp){c.close();return;}rc=c;rSeen=Date.now();rNonce=rhex(16);const m=rget('abw_rkey').slice(-1)[0];c.send({t:'rhi',id:m?m.id:'',n:rNonce});
  c.on('data',d=>{if(p!==rp||!d)return;rSeen=Date.now();rGot(c,d,ready);});c.on('close',()=>{if(rc===c)rc=null;});});});}
let rAsk='';function rGot(c,d,ready){const m=rget('abw_rkey').slice(-1)[0];
 if(d.t==='rnew'){rAsk='code';if(remoteOn){rStop=true;rLost('This phone is not linked any more.');return;}if(ready)ready();}
 else if(d.t==='rch'&&m){sign(m.key,'host'+rNonce).then(h=>{if(h!==d.m){rAsk='code';if(ready&&!remoteOn)ready();return;}sign(m.key,'phone'+String(d.n)).then(x=>{try{c.send({t:'rau',m:x});}catch(e){}});rAsk='key';});} // the laptop proved that it is really yours
 else if(d.t==='rkey'&&/^[a-f0-9]{16}$/.test(d.id)&&/^[a-f0-9]{64}$/.test(d.key)){rput('abw_rkey',[{id:d.id,key:d.key}]);}
 else if(d.t==='rok'){rAsk='ok';if(remoteOn)rBack();else if(ready&&$('rcard').classList.contains('hide'))ready();else if(!$('rcard').classList.contains('hide')&&$('rCodeBox'))rEnter();}
 else if(d.t==='rbad'){const e=$('rErr');if(e)e.textContent=String(d.m).slice(0,120);}
 else if(d.t==='rst'){rState=d;if(remoteOn)rShow(d);}}
function rChoose(start){const E=$('rcard'),code=rAsk!=='ok';$('teachOnly').classList.add('hide');E.classList.remove('hide');E.innerHTML='<div class="q" style="margin-top:0">Your class is open on another device</div><button class="big green" id="rGo">📱 Control this class</button><button class="big plain" id="rNew">Start a new class here</button>';
 $('rNew').onclick=()=>{rClose();E.classList.add('hide');start();};$('rGo').onclick=()=>{if(rAsk==='ok'){rEnter();return;}E.innerHTML='<div class="q" style="margin-top:0">Type the link code</div><p>On the other device, open <b>📱 Use my phone too</b> and tap <b>Show a link code</b>.</p><input id="rCodeBox" inputmode="numeric" maxlength="6" autocomplete="off" aria-label="Link code" style="text-align:center;font-size:34px;letter-spacing:8px"><div class="msg" id="rErr"></div><button class="big green" id="rSend">Link</button><button class="big plain" id="rNo">Back</button>';
  $('rSend').onclick=()=>{const v=$('rCodeBox').value.replace(/\D/g,'');if(v.length!==6){$('rErr').textContent='The code has 6 numbers.';return;}if(!rc||!rc.open){$('rErr').textContent='Lost the connection. Refresh and try again.';return;}$('rErr').textContent='Linking…';rc.send({t:'rcode',c:v});};$('rCodeBox').onkeydown=e=>{if(e.key==='Enter')$('rSend').click();};$('rNo').onclick=()=>rChoose(start);$('rCodeBox').focus();};}
function rEnter(){remoteOn=true;rStop=false;S.mode='remote';keepAwake();document.body.classList.add('rem');$('rcard').classList.add('hide');['menu','logo'].forEach(k=>$(k).classList.add('hide'));$('tpanel').classList.remove('hide');$('trem').parentElement.classList.add('hide');$('tcsv').classList.add('hide');$('twatch').previousElementSibling.classList.add('hide');$('twatch').classList.add('hide');$('tbossk').innerHTML=BOSSES.map((b,k)=>`<option value="${k}">${b.e} ${b.n} ${'⭐'.repeat(k+1)}</option>`).join('');rBack();if(rState)rShow(rState);toast('📱 This phone controls the class now.',3000);}
function rBack(){$('rlink').className='on';$('rlink').innerHTML='🟢 Connected to your class';}
function rLost(t){$('rlink').className='off';$('rlink').innerHTML='🟠 '+(t||'Looking for your class… Is the page still open on the other device?')+' <button class="plain" id="rRe">Start page</button>';$('rRe').onclick=()=>location.reload();}
// keep only simple tags and our own button data, so nothing strange can run on the phone
function safeHtml(h){const D=new DOMParser().parseFromString('<div>'+String(h).slice(0,60000)+'</div>','text/html'),ok=['TABLE','TBODY','TR','TD','TH','B','SMALL','BR','DIV','BUTTON'],walk=e=>[...e.children].forEach(c=>{if(!ok.includes(c.tagName)){c.remove();return;}[...c.attributes].forEach(a=>{if(!/^(class|data-[hxvb]|aria-label)$/.test(a.name))c.removeAttribute(a.name);});walk(c);});walk(D.body.firstChild);return D.body.firstChild.innerHTML;}
let rLv='';function rShow(s){const busyEl=document.activeElement;$('tcode').textContent=String(s.code).slice(0,8);for(const id in s.v||{}){const e=rEl(id);if(!e||e===busyEl||id==='tq')continue;if(e.type==='checkbox')e.checked=!!s.v[id];else if(e.value!==s.v[id])e.value=String(s.v[id]).slice(0,60);}
 for(const id in s.b||{}){const e=rEl(id);if(e&&e.tagName==='BUTTON'){const t=String(s.b[id][0]).slice(0,80);if(e.textContent!==t)e.textContent=t;const c=String(s.b[id][1]).replace(/[^a-z ]/g,'');if(e.className!==c)e.className=c;}}
 setHtml($('tlist'),safeHtml(s.list));setHtml($('tsolo'),safeHtml(s.solo));$('tsoloN').textContent=String(s.sn).slice(0,40);$('tqinfo').textContent=String(s.qi).slice(0,80);
 const j=JSON.stringify([s.w,s.k]);if(j!==rLv){rLv=j;wait=(Array.isArray(s.w)?s.w:[]).slice(0,40).map(fixLevel).filter(Boolean);okL=(Array.isArray(s.k)?s.k:[]).slice(0,40).map(fixLevel).filter(Boolean);drawLv();}
 const m=String(s.m||'').slice(0,120);if(m!==rToast){rToast=m;if(m)toast(m,2600);}}
const rDo=m=>{if(rc&&rc.open)try{rc.send(Object.assign({t:'rdo'},m));if(navigator.vibrate)navigator.vibrate(15);}catch(e){}else toast('Not connected. Please wait a moment.');};
['click','pointerdown','change'].forEach(ty=>$('tpanel').addEventListener(ty,e=>{if(!remoteOn)return;const T=e.target,b=T.closest('button'),f=T.closest('select,input,textarea');if(!b&&!f)return;e.stopImmediatePropagation();
 if(ty==='change'&&f&&f.id){if(f.id!=='tq'){rDo({k:'set',id:f.id,v:f.type==='checkbox'?f.checked:f.value});f.blur();}return;}if(!b||ty!=='click')return;const box=b.closest('#tlist,#tsolo');
 if(box){const a=['x','b','v','h'].find(k=>b.dataset[k]!==undefined);if(a)rDo({k:'row',c:box.id,a,v:b.dataset[a]});return;}
 const L=b.closest('[data-l]');if(L){const l=(L.dataset.ok==='1'?okL:wait).find(x=>x.i===L.dataset.l);if(l){rDo({k:'lv',a:b.dataset.k,i:l.i,s:lvSig(l)});b.disabled=true;setTimeout(()=>b.disabled=false,1500);}return;}
 if(b.id==='tqadd'){rDo({k:'set',id:'tq',v:$('tq').value});rDo({k:'click',id:'tqadd'});$('tq').value='';return;}if(b.id)rDo({k:'click',id:b.id});},true));
// the phone may sleep or change network: connect again by itself
if(TEACH){let tryT=0;steady(()=>{if(!remoteOn||rStop)return;const now=Date.now();if(rc&&rc.open&&now-rSeen<9000)return;if(now-rSeen>4000)rLost();if(now>tryT){tryT=now+(wsLast()?9000:12000);rOpen(null,null);}},1500);}
