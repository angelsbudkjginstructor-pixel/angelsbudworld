const band=g=>g<=2?0:g<=4?1:2;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clean=(s,n)=>String(s==null?'':s).replace(/[<>&"]/g,'').slice(0,n);
const num=v=>Number.isFinite(+v)?+v:0, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const rnd=n=>1+Math.floor(Math.random()*n);
let customQ=[]; // the teacher's own questions: {s,q,o:[correct,...]}
const validQ=q=>!!q&&SUBJ.includes(q.s)&&typeof q.q==='string'&&q.q.length>0&&Array.isArray(q.o)&&q.o.length>=2&&q.o.length<=4&&q.o.every(x=>typeof x==='string');
