function mathQ(g){
 let a,b,ans,txt;
 if(g<=2){a=rnd(10);b=rnd(10);
  if(Math.random()<.5){ans=a+b;txt=a+' + '+b;}else{if(b>a){const t=a;a=b;b=t;}ans=a-b;txt=a+' − '+b;}}
 else if(g<=4){const k=Math.random();
  if(k<.4){a=10+rnd(80);b=rnd(9);ans=a+b;txt=a+' + '+b;}
  else if(k<.6){a=20+rnd(70);b=rnd(19);ans=a-b;txt=a+' − '+b;}
  else{a=rnd(5)+1;b=rnd(10);ans=a*b;txt=a+' × '+b;}}
 else{const k=Math.random();
  if(k<.45){a=rnd(6)+6;b=rnd(12);ans=a*b;txt=a+' × '+b;}
  else if(k<.7){b=rnd(11)+1;ans=rnd(12);a=b*ans;txt=a+' ÷ '+b;}
  else{a=100+rnd(400);b=100+rnd(400);ans=a+b;txt=a+' + '+b;}}
 const set=new Set([ans]);
 for(const o of shuffle([1,2,3,-1,-2,-3,10,-10])){if(set.size>=4)break;if(ans+o>=0)set.add(ans+o);}
 return {q:'What is '+txt+' ?',opts:shuffle([...set].map(v=>({t:String(v),c:v===ans})))};
}
