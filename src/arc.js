/* ---------- 11. ARCADE (five quick games in a window) ---------- */
function startBubbles(){
 openModal('MATH BUBBLES','#ff7043');let n=0,total=6;
 function round(){
  if(n>=total){cancelAnimationFrame(loopId);addScore(10);endCard('🎉 All popped!<br>+10 bonus','Back to the world');return;}
  const q=mathQ(effGrade());
  $('mBody').innerHTML='<div class="dots">'+'●'.repeat(n)+'○'.repeat(total-n)+'</div><div class="q">'+esc(q.q)+'<br><small>Pop the right bubble!</small></div><div class="field" id="field"></div><div class="msg" id="msg"></div>';
  const field=$('field'),W=field.clientWidth||520;
  const bs=q.opts.map((o,i)=>{const el=document.createElement('div');el.className='bubble';el.textContent=o.t;
   const b={el,y:-Math.random()*220,vy:.5+Math.random()*.4};el.style.left=((W/4)*i+(W/4-92)/2)+'px';
   el.onclick=()=>{if(o.c){n++;answered('math',true);addScore(10);cancelAnimationFrame(loopId);$('msg').textContent='💥 Pop! +10';setTimeout(round,700);}
    else{el.style.opacity=.3;answered('math',false);$('msg').textContent='Not that one. Keep looking!';}};
   field.appendChild(el);return b;});
  (function tick(){const H=field.clientHeight||330;bs.forEach(b=>{b.y+=b.vy;if(b.y>H)b.y=-100;b.el.style.top=b.y+'px';});loopId=requestAnimationFrame(tick);})();
 }
 round();
}
function startMatch(){
 openModal('WORD MATCH','#26c6da');
 const pairs=shuffle(WORDS[band(effGrade())]).slice(0,6);
 const left=shuffle(pairs.map((p,i)=>({t:p[0],i}))),right=shuffle(pairs.map((p,i)=>({t:p[1],i})));
 let sel=null,matched=0;
 $('mBody').innerHTML='<div class="q">Match English with Bahasa Malaysia</div><div class="cols"><div id="cl"></div><div id="cr"></div></div><div class="msg" id="msg"></div>';
 function mk(list,col,side){list.forEach(it=>{const b=document.createElement('button');b.className='wm';b.textContent=it.t;
  b.onclick=()=>{if(b.classList.contains('done'))return;
   if(!sel||sel.side===side){if(sel)sel.b.classList.remove('sel');sel={b,it,side};b.classList.add('sel');return;}
   if(sel.it.i===it.i){sel.b.classList.remove('sel');sel.b.classList.add('done');b.classList.add('done');sel=null;matched++;answered('bm',true);addScore(5);$('msg').textContent='✅ Match! +5';
    if(matched===pairs.length){addScore(10);setTimeout(()=>endCard('🎉 All matched!<br>+10 bonus','Back to the world'),800);}}
   else{const a=sel.b;a.classList.remove('sel');[a,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad'),350);});sel=null;answered('bm',false);$('msg').textContent='Not a pair. Try again!';}};
  col.appendChild(b);});}
 mk(left,$('cl'),'L');mk(right,$('cr'),'R');
}
function startTF(){
 openModal('TRUE OR FALSE','#f9a825');
 const cu=customQ.filter(c=>c.s==='sej').map(c=>({q:c.q,o:c.o}));
 const pool=shuffle(BANK.sej[band(effGrade())].concat(cu)).slice(0,6);let n=0;
 function next(){
  if(n>=pool.length){addScore(10);endCard('🎉 Finished!<br>+10 bonus','Back to the world');return;}
  const q=pool[n],truth=Math.random()<.5,ans=truth?q.o[0]:q.o[1+Math.floor(Math.random()*(q.o.length-1))];
  $('mBody').innerHTML='<div class="dots">'+'●'.repeat(n)+'○'.repeat(pool.length-n)+'</div><div class="q">'+esc(q.q)+'<br><br>Answer: <u>'+esc(ans)+'</u><br>Is this true? <button class="spk" id="spk">🔊</button></div><div class="tf"><button class="green" id="bt">✔ TRUE</button><button class="red" id="bf">✘ FALSE</button></div><div class="msg" id="msg"></div>';
  $('spk').onclick=()=>speak(q.q+'. '+ans+'. Is this true?','sej');
  const pick=v=>{$('bt').disabled=$('bf').disabled=true;
   if(v===truth){answered('sej',true);addScore(10);$('msg').textContent='⭐ Correct! +10';}else{answered('sej',false);$('msg').textContent='Not quite. The right answer is: '+q.o[0];}
   n++;setTimeout(next,1600);};
  $('bt').onclick=()=>pick(true);$('bf').onclick=()=>pick(false);}
 next();
}
function startSpell(){ // tap the letters in the right order to spell the picture
 const lang=S.focus==='bm'?'bm':S.focus==='english'?'en':(Math.random()<.5?'en':'bm'),subj=lang==='bm'?'bm':'english';
 openModal('SPELL IT','#26a69a');
 const words=shuffle(SPELL[lang][band(effGrade())]).slice(0,5);let n=0;
 function next(){
  if(n>=words.length){addScore(10);endCard('🎉 Great spelling!<br>+10 bonus','Back to the world');return;}
  const w=words[n][0],pic=words[n][1];let pos=0;
  $('mBody').innerHTML='<div class="dots">'+'●'.repeat(n)+'○'.repeat(words.length-n)+'</div><div class="emoji">'+pic+'</div><div class="msg">'+(lang==='bm'?'Eja perkataan ini (Bahasa Malaysia)':'Spell this word (English)')+' <button class="spk" id="spk">🔊</button></div><div class="slots" id="slots"></div><div class="letters" id="letters"></div><div class="msg" id="msg"></div>';
  $('spk').onclick=()=>speak(w,subj);
  const slots=[];w.split('').forEach(()=>{const s=document.createElement('span');s.className='slot';s.textContent=' ';$('slots').appendChild(s);slots.push(s);});
  shuffle(w.split('')).forEach(ch=>{const b=document.createElement('button');b.className='let';b.textContent=ch.toUpperCase();
   b.onclick=()=>{if(b.disabled)return;
    if(ch===w[pos]){slots[pos].textContent=ch.toUpperCase();pos++;b.disabled=true;SND.pop();
     if(pos===w.length){n++;answered(subj,true);addScore(10);$('msg').textContent='⭐ Well done! +10';setTimeout(next,1000);}}
    else{b.style.animation='shake .3s';setTimeout(()=>b.style.animation='',350);answered(subj,false);$('msg').textContent='Try another letter!';}};
   $('letters').appendChild(b);});}
 next();
}
function startSort(){ // put each thing in the right group
 openModal('SORT IT','#ab47bc');
 const set=SORTS[band(effGrade())],items=shuffle(set.items);let n=0;
 function next(){
  if(n>=items.length){addScore(10);endCard('🎉 All sorted!<br>+10 bonus','Back to the world');return;}
  const it=items[n];
  $('mBody').innerHTML='<div class="dots">'+'●'.repeat(n)+'○'.repeat(items.length-n)+'</div><div class="msg">Which group? / Kumpulan mana?</div><div class="sortitem">'+esc(it[0])+'</div><div class="bins" id="bins"></div><div class="msg" id="msg"></div>';
  set.bins.forEach((bn,bi)=>{const b=document.createElement('button');b.innerHTML=bn[1]+'<br>'+esc(bn[0]);
   b.onclick=()=>{if(bi===it[1]){n++;answered('sej',true);addScore(5);$('msg').textContent='✅ Yes! +5';[...$('bins').children].forEach(x=>x.disabled=true);setTimeout(next,800);}
    else{b.classList.add('bad');answered('sej',false);$('msg').textContent='Not that group. Try again!';setTimeout(()=>b.classList.remove('bad'),350);}};
   $('bins').appendChild(b);});}
 next();
}
