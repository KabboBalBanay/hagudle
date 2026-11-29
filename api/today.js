const WORDS=require('./_words.js').split(' ');
const T='হাগু',LAUNCH='2026-11-29';
const RE=/([\u0995-\u09B9\u09CE\u09DC\u09DD\u09DF](?:\u09CD[\u0995-\u09B9\u09CE\u09DC\u09DD\u09DF])*|[\u0985-\u0994])([\u09BE-\u09CC\u0981-\u0983]*)/gu;
const seg=w=>[...w.matchAll(RE)].map(m=>[m[1],m[2]]);
const B=new Map(),adj={};
for(const w of WORDS){const u=seg(w);u.forEach(([b,s],i)=>{
 const p=u.slice(0,i).map(x=>x.join('')).join(''),q=u.slice(i+1).map(x=>x.join('')).join('');
 for(const k of [i+'|'+p+'|'+q+'|s|'+s,i+'|'+p+'|'+q+'|b|'+b]){if(!B.has(k))B.set(k,[]);B.get(k).push(w)}})}
for(const g of B.values())if(g.length>1)for(const a of g)for(const b of g)if(a!==b)(adj[a]=adj[a]||new Set()).add(b);
const D={[T]:0},Q=[T];
for(let i=0;i<Q.length;i++){const x=Q[i];for(const y of adj[x]||[])if(!(y in D)){D[y]=D[x]+1;Q.push(y)}}
const POOL=WORDS.filter(w=>D[w]>=3&&D[w]<=6).sort();
const hash=s=>{let h=2166136261;for(const c of Buffer.from(s)){h^=c;h=Math.imul(h,16777619)>>>0}return h};
module.exports=(req,res)=>{
  // Bangladesh date (UTC+6). The page cannot choose the date, so future words never leave the server.
  const date=new Date(Date.now()+6*3600*1000).toISOString().slice(0,10);
  const start=POOL[hash((process.env.HAGU_SECRET||'change-me')+date)%POOL.length];
  const no=Math.floor((Date.parse(date)-Date.parse(LAUNCH))/864e5)+1;
  res.setHeader('Cache-Control','no-store');
  res.status(200).json({date,start,par:D[start],no});
};
