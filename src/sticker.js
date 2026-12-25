
/* ---------- 15Z. STICKER ALBUM (v21): 32 Malaysian stickers. Every sticker has a short fact in English and Bahasa Malaysia ----------
   [id, picture, English name, Malay name, fact in English, fact in Malay]. To add a sticker, add a line. S.stk keeps the ids the student has. */
const STK={
 animal:{n:'Animals / Haiwan',e:'🐅',c:'#2f7d32',gift:['pet','tapir','Baby Tapir'],L:[
  ['tiger','🐅','Malayan tiger','Harimau Malaya','The Malayan tiger is on the Malaysian coat of arms.','Harimau Malaya ada pada Jata Negara Malaysia.'],
  ['orang','🦧','Orangutan','Orang utan','Orangutans live in the forests of Sabah and Sarawak.','Orang utan tinggal di hutan Sabah dan Sarawak.'],
  ['turtle','🐢','Sea turtle','Penyu','Sea turtles come to the beach at night to lay eggs.','Penyu naik ke pantai pada waktu malam untuk bertelur.'],
  ['gajah','🐘','Asian elephant','Gajah Asia','Asian elephants have smaller ears than African elephants.','Telinga gajah Asia lebih kecil daripada telinga gajah Afrika.'],
  ['sunbear','🐻','Sun bear','Beruang matahari','The sun bear is the smallest bear in the world.','Beruang matahari ialah beruang paling kecil di dunia.'],
  ['brooke','🦋','Rajah Brooke butterfly','Rama-rama Rajah Brooke','This green and black butterfly is the national butterfly of Malaysia.','Rama-rama hijau dan hitam ini ialah rama-rama kebangsaan Malaysia.'],
  ['bekantan','🐒','Proboscis monkey','Monyet belanda','This monkey has a very long nose and lives only on Borneo.','Monyet ini berhidung panjang dan hanya hidup di Borneo.'],
  ['helang','🦅','Brahminy kite','Helang merah','This eagle is the symbol of Langkawi.','Helang ini ialah lambang Pulau Langkawi.']]},
 food:{n:'Food / Makanan',e:'🍢',c:'#c2410c',gift:['hat','lemakhat','Nasi lemak hat'],L:[
  ['lemak','🍚','Coconut rice','Nasi lemak','The rice is cooked in coconut milk.','Nasi ini dimasak dengan santan.'],
  ['satay','🍢','Satay','Satai','Satay is grilled meat on a stick. It is eaten with peanut sauce.','Satai ialah daging bakar pada lidi. Satai dimakan dengan kuah kacang.'],
  ['canai','🫓','Flat bread','Roti canai','The dough is thrown and stretched until it is very thin.','Doh ditebar sehingga menjadi sangat nipis.'],
  ['laksa','🍜','Laksa','Laksa','Many states have their own kind of laksa.','Banyak negeri mempunyai laksa yang tersendiri.'],
  ['cendol','🍧','Cendol','Cendol','Cendol has green jelly, coconut milk and palm sugar.','Cendol mempunyai jeli hijau, santan dan gula melaka.'],
  ['tarik','🍵','Pulled tea','Teh tarik','The tea is poured from cup to cup to make bubbles.','Teh dituang dari cawan ke cawan supaya berbuih.'],
  ['goreng','🍌','Banana fritters','Pisang goreng','Bananas are covered in batter and fried.','Pisang disalut tepung lalu digoreng.'],
  ['kandar','🍛','Nasi kandar','Nasi kandar','This rice dish is famous in Penang.','Hidangan nasi ini terkenal di Pulau Pinang.']]},
 place:{n:'Places / Tempat',e:'🏙️',c:'#0b74cc',gift:['hat','klcchat','Twin Towers hat'],L:[
  ['klcc','🏙️','Petronas Twin Towers','Menara Berkembar Petronas','The towers in Kuala Lumpur have 88 floors.','Menara di Kuala Lumpur ini mempunyai 88 tingkat.'],
  ['famosa','🏰','A Famosa','A Famosa','The Portuguese built this fort in Melaka.','Orang Portugis membina kubu ini di Melaka.'],
  ['kinabalu','🏔️','Mount Kinabalu','Gunung Kinabalu','It is the highest mountain in Malaysia. It is in Sabah.','Inilah gunung tertinggi di Malaysia. Gunung ini terletak di Sabah.'],
  ['batu','🛕','Batu Caves','Batu Caves','You climb 272 colourful steps to reach the big cave.','Kita mendaki 272 anak tangga berwarna-warni ke gua besar.'],
  ['skyb','🌉','Langkawi Sky Bridge','Jambatan Langit Langkawi','This curved bridge is high on Mount Mat Cincang.','Jambatan melengkung ini terletak tinggi di Gunung Mat Cincang.'],
  ['masjid','🕌','National Mosque','Masjid Negara','Its roof looks like an open umbrella.','Bumbungnya kelihatan seperti payung yang terbuka.'],
  ['negara','🌳','Taman Negara','Taman Negara','It is one of the oldest rainforests in the world.','Inilah salah satu hutan hujan tertua di dunia.'],
  ['sipadan','🏝️','Sipadan Island','Pulau Sipadan','People come to this Sabah island to dive and see turtles.','Orang datang ke pulau di Sabah ini untuk menyelam dan melihat penyu.']]},
 hero:{n:'Heroes / Tokoh',e:'⚔️',c:'#6d3fd1',gift:['hat','tanjakemas','Golden tanjak'],L:[
  ['param','👑','Parameswara','Parameswara','He founded Melaka around the year 1400.','Beliau mengasaskan Melaka sekitar tahun 1400.'],
  ['tuah','⚔️','Hang Tuah','Hang Tuah','He is a brave warrior in the old stories of Melaka.','Beliau ialah pahlawan berani dalam hikayat lama Melaka.'],
  ['perak','📜','Tun Perak','Tun Perak','He was a wise Bendahara, the chief minister of Melaka.','Beliau ialah Bendahara Melaka yang bijaksana.'],
  ['kilau','🗡️','Mat Kilau','Mat Kilau','He was a warrior from Pahang who fought the British.','Beliau ialah pahlawan Pahang yang menentang British.'],
  ['tunku','🎖️','Tunku Abdul Rahman','Tunku Abdul Rahman','He was our first Prime Minister. He declared independence in 1957.','Beliau ialah Perdana Menteri pertama. Beliau mengisytiharkan kemerdekaan pada tahun 1957.'],
  ['tcl','🤝','Tun Tan Cheng Lock','Tun Tan Cheng Lock','He was the first leader of the MCA and worked for independence.','Beliau ialah pemimpin pertama MCA dan berusaha untuk kemerdekaan.'],
  ['samb','🤲','Tun V. T. Sambanthan','Tun V. T. Sambanthan','He led the MIC and worked for independence.','Beliau memimpin MIC dan berusaha untuk kemerdekaan.'],
  ['nicol','🏆','Nicol David','Nicol David','She was the number one squash player in the world for nine years.','Beliau ialah pemain skuasy nombor satu dunia selama sembilan tahun.']]}};
const STKA=Object.keys(STK).reduce((o,k)=>{STK[k].L.forEach(s=>o[s[0]]=s);return o;},{}),stkHas=k=>STK[k].L.filter(s=>S.stk.includes(s[0])).length;
// ----- THE PRIZES: one for every full page, and one for the whole album -----
Object.assign(PETS,{tapir:{n:'Baby Tapir',r:2,b:.7,c:0x2b2b38,c2:0xf4f6ff,ear:'tuft',st:'Sticker album: Animals',k:[['sell',.2],['coin',.1]]},goldtiger:{n:'Golden Tiger',r:3,b:1.3,c:0xffb52e,c2:0xfff3d0,ear:'tuft',tail:'big',glow:0xffd23f,st:'Finish the sticker album',k:[['speed',.15],['power',.3]]}});
PETX.tapir=b=>{mesh(sph(.505,18),0xf4f6ff,0,.55,-.12,b,false).scale.set(1.02,.9,.8);const n=mesh(rbox(.24,.24,.42,.1),0x2b2b38,0,.52,.56,b);n.rotation.x=.45;};
PETX.goldtiger=b=>{for(let i=0;i<3;i++)[-1,1].forEach(s=>{const m=mesh(rbox(.07,.3,.05,.02),0x5a2d0a,s*.47,.62,.16-i*.2,b,false);m.rotation.z=s*.35;});mesh(cone(.07,.18,4),0x5a2d0a,0,.98,.36,b,false).rotation.x=2.6;};
SK.tapir={n:'Tapir Nap',e:'🐽',w:'rest',b:'bubble'};SK.goldtiger={n:'Golden Roar',e:'🐅',w:'rush',b:'drain'};
HATS.push(['lemakhat','Nasi lemak hat',0,'album'],['klcchat','Twin Towers hat',0,'album'],['tanjakemas','Golden tanjak',0,'album']);
Object.assign(HP,{lemakhat:['sell',.3],klcchat:['jump',.12],tanjakemas:['power',.12]});
Object.assign(HATX,{lemakhat(h){mesh(cyl(.62,.5,.14,22),0x3f8f3f,0,.05,0,h);mesh(sph(.42,18),0xffffff,0,.12,0,h).scale.y=.8;mesh(sph(.17,12),0xffffff,.3,.2,.26,h);mesh(sph(.1,10),0xffb300,.32,.25,.36,h,false);mesh(rbox(.3,.12,.2,.05),0xd1301f,-.3,.2,.26,h);for(let i=0;i<4;i++)mesh(sph(.06,6),0xb5793f,-.05+i*.05,.18+(i%2)*.05,.42,h,false);},
 klcchat(h){[-1,1].forEach(s=>{for(let i=0;i<4;i++)mesh(cyl(.17-i*.03,.19-i*.03,.26,12),0xc9d6e6,s*.26,.12+i*.25,0,h);mesh(cone(.05,.36,8),0xeaf2fb,s*.26,1.2,0,h);});mesh(rbox(.4,.07,.12,.02),0xeaf2fb,0,.5,0,h);mesh(cyl(.55,.58,.08,24),0x0b74cc,0,0,0,h);},
 tanjakemas(h){const m=M(0xffc21a,{glow:.25});mesh(cyl(.56,.56,.3,22),m,0,.05,0,h);const a=mesh(cone(.36,.95,4),m,.12,.5,.05,h);a.rotation.z=-.4;a.scale.z=.45;const c=mesh(cone(.24,.6,4),0xd1301f,-.2,.36,.08,h);c.rotation.z=.35;c.scale.z=.4;mesh(octaG(),M(0xff4f6d,{glow:.7}),0,.1,.56,h,false).scale.setScalar(.1);}});
// ----- GETTING A STICKER -----
function sayS(s){speak(s[2]+'. '+s[4],'english');}
function giveSticker(k,then){const P=STK[k],L=P.L.filter(s=>!S.stk.includes(s[0])),isNew=L.length>0,s=isNew?pick(L):pick(P.L);SND.win();if(me){me.userData.happy=3;burst(me.position.x,me.position.y+2.5,me.position.z,PARTY,60,10);}
 let gift='';if(isNew){S.stk.push(s[0]);if(L.length===1)gift=stkGift(P.gift);if(S.stk.length===Object.keys(STKA).length&&!S.pets.goldtiger){giveFx('goldtiger');gift+='<br>🐅 The whole album is full! You got the <b>Golden Tiger</b>!';}save();}else addCoins(40);
 openModal(isNew?'✨ New sticker!':'You have this one already',P.c);$('mBody').innerHTML=`<div class="stkb"><i>${s[1]}</i><b>${s[2]}</b>${s[3]!==s[2]?`<em>${s[3]}</em>`:''}</div><div class="q">${s[4]}<br><small>${s[5]}</small></div>${gift?`<div class="q" style="color:${P.c}">${gift}</div>`:isNew?'':'<div class="q"><small>+40 coins instead</small></div>'}<div class="row" style="flex-wrap:nowrap"><button class="big plain" id="s1">🔊 English</button><button class="big plain" id="s2">🔊 Bahasa Malaysia</button></div><button class="big green" id="ok">Put it in my album</button>`;
 $('s1').onclick=()=>sayS(s);$('s2').onclick=()=>speak(s[3]+'. '+s[5],'bm');$('ok').onclick=()=>{closeModal();if(then)then();};if(S.read)sayS(s);}
function stkGift(g){if(g[0]==='pet'){giveFx(g[1]);return '🎁 Page finished! New pet: <b>'+g[2]+'</b>';}if(!S.owned.includes(g[1]))S.owned.push(g[1]);return '🎁 Page finished! New hat: <b>'+g[2]+'</b>';}
// ----- THE ALBUM WINDOW -----
function openAlbum(k){k=STK[k]?k:'animal';const P=STK[k],n=stkHas(k),all=S.stk.length;openModal('📖 Sticker album · '+all+' of '+Object.keys(STKA).length,P.c);const g=P.gift,got=n===P.L.length;
 $('mBody').innerHTML='<div class="tabs">'+Object.keys(STK).map(t=>`<button class="ch ${t===k?'on':'plain'}" data-t="${t}">${STK[t].e} ${stkHas(t)}/${STK[t].L.length}</button>`).join('')+`</div><div class="q" style="margin:4px 0 10px">${P.n.split(' / ')[0]}<br><small>${got?'✅ Page finished! You have the '+g[2]+'.':'🎁 Fill this page to get the '+g[2]+'.'}</small></div><div class="stk">${P.L.map(s=>S.stk.includes(s[0])?`<button data-s="${s[0]}" style="--c:${P.c}"><i>${s[1]}</i>${s[2]}</button>`:'<div><i>❔</i>?</div>').join('')}</div><div class="row" style="flex-wrap:nowrap;margin-top:12px"><button class="big blue" id="qz" ${all<3?'disabled':''}>🧠 Quiz me${all<3?' (get 3 stickers first)':''}</button>${area&&area.k==='malaysia'?'':'<button class="big green" id="go">🇲🇾 Find more</button>'}</div><p style="text-align:center;font-weight:500;margin:10px 0 0">Get stickers on Malaysia Island: towers, fort, night market and forest.</p>`;
 $('mBody').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>openAlbum(b.dataset.t));$('mBody').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=STKA[b.dataset.s];openModal(s[1]+' '+s[2],P.c);$('mBody').innerHTML=`<div class="stkb"><i>${s[1]}</i><b>${s[2]}</b><em>${s[3]}</em></div><div class="q">${s[4]}<br><small>${s[5]}</small></div><div class="row" style="flex-wrap:nowrap"><button class="big plain" id="s1">🔊 English</button><button class="big plain" id="s2">🔊 Bahasa Malaysia</button></div><button class="big green" id="ok">Back to the album</button>`;$('s1').onclick=()=>sayS(s);$('s2').onclick=()=>speak(s[3]+'. '+s[5],'bm');$('ok').onclick=()=>openAlbum(k);});
 $('qz').onclick=stkQuiz;if($('go'))$('go').onclick=()=>{closeModal();startMalaysia();};}
// a quiz about stickers the student already has. The first 5 right answers of a day give coins.
function stkQ(){const id=pick(S.stk),k=Object.keys(STK).find(q=>STK[q].L.some(s=>s[0]===id)),s=STKA[id],bm=S.focus==='bm',nm=x=>bm?x[3]:x[2],hide=t=>nm(s).split(' ').concat(s[3].split(' '),s[2].split(' ')).filter(w=>w.length>3).reduce((a,w)=>a.replace(new RegExp(w+'s?','gi'),'___'),t).replace(/(___ ?)+/g,'___ ');return {s:bm?'bm':'sej',q:hide(bm?s[5]:s[4])+(bm?' Apakah atau siapakah ini?':' What or who is it?'),opts:shuffle([{t:s[1]+' '+nm(s),c:true}].concat(shuffle(STK[k].L.filter(x=>x!==s)).slice(0,2).map(x=>({t:x[1]+' '+nm(x)}))))};}
function stkQuiz(){quickQ('🧠 Sticker quiz',()=>{if(S.sq.d!==today())S.sq={d:today(),n:0};if(S.sq.n<5){S.sq.n++;addCoins(20);pop('+20 🪙','#ffe27a');}save();openAlbum();},stkQ());}
