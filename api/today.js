const W=require('./_words.js').split(' ');
const T='হাগু',HS='\u09CD',PH='যরলবমন';
const RE=/([\u0995-\u09B9\u09CE\u09DC\u09DD\u09DF](?:\u09CD[\u0995-\u09B9\u09CE\u09DC\u09DD\u09DF])*|[\u0985-\u0994])([\u09BE-\u09CC\u0981-\u0983]*)/gu;
// a unit = [ref(0/1), base, phala, kar, mark]
const unit=m=>{let p=m[1].split(HS),ref=0,ph='';
 if(p.length>1&&p[0]==='র'){ref=1;p=p.slice(1)}
 if(p.length>1&&PH.includes(p[p.length-1]))ph=p.pop();
 let k='',mk='';for(const c of m[2])('ঁংঃ'.includes(c)?(mk+=c):(k+=c));
 return [ref,p.join(HS),ph,k,mk]};
const seg=w=>[...w.matchAll(RE)].map(unit);
const uj=x=>(x[0]?'র'+HS:'')+x[1]+(x[2]?HS+x[2]:'')+x[3]+x[4];
const jn=u=>u.map(uj).join('');
const S=new Set(W),U={},B=new Map(),adj={};
for(const w of W){const u=seg(w);U[w]=u;
 u.forEach((x,i)=>{for(let s=0;s<5;s++){
  const k=i+'/'+s+'/'+u.map((y,j)=>j===i?y.filter((_,t)=>t!==s).join('.'):y.join('.')).join('|');
  if(!B.has(k))B.set(k,[]);B.get(k).push(w)}})}
for(const g of B.values())if(g.length>1)for(const a of g)for(const b of g)if(a!==b)(adj[a]=adj[a]||new Set()).add(b);
const D={[T]:0},N={},Q=[T];
for(let i=0;i<Q.length;i++){const x=Q[i];for(const y of adj[x]||[])if(!(y in D)){D[y]=D[x]+1;N[y]=x;Q.push(y)}}
const POOL=W.filter(w=>D[w]>=3&&D[w]<=6).sort();
const LAUNCH='2026-11-29';
const hash=s=>{let h=2166136261;for(const c of Buffer.from(s)){h^=c;h=Math.imul(h,16777619)>>>0}return h};
module.exports=(req,res)=>{
  // Bangladesh date (UTC+6). The page cannot choose the date, so future words never leave the server.
  const date=new Date(Date.now()+6*3600*1000).toISOString().slice(0,10);
  const start=POOL[hash((process.env.HAGU_SECRET||'change-me')+date)%POOL.length];
  const no=Math.floor((Date.parse(date)-Date.parse(LAUNCH))/864e5)+1;
  res.setHeader('Cache-Control','no-store');
  res.status(200).json({date,start,par:D[start],no});
};