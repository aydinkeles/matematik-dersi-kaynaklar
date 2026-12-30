const fs=require('fs');const src=['core.js','c1.js','c2.js','c3.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
new Function(src+`
let bad=0,cnt=0;const E=(m)=>{if(bad++<40)console.log(m)};let maxStem=0;
GEN.forEach((t,i)=>{console.log(i,TOP[i].n,t.map(x=>x.length).join());t.forEach((L,l)=>{if(L.length<5)E('az '+i+l);L.forEach((g,k)=>{const seenA=new Set();for(let s=1;s<=300;s++){let q;const id=[i,l,k,s].join('.');try{q=make(i,l,k,s*7919)}catch(e){E(id+' HATA '+e.stack.slice(0,200));break}cnt++;const all=JSON.stringify(q);if(/undefined|NaN|Infinity|\\[object/.test(all))E(id+' bozuk '+all.slice(0,300));
 const kinds=['a','n','m','ord','paint'].filter(x=>x in q);if(kinds.length!==1)E(id+' tür '+kinds);if(!q.s.length||q.s.some(x=>x==null||x===''))E(id+' çözüm yok');
 if('a' in q){const u=new Set([q.a,...q.o]);if(u.size!==q.o.length+1)E(id+' seçenek çakışması '+q.q.slice(0,60)+JSON.stringify(q.pic?q.o.length:[q.a,...q.o]));if(!q.few&&q.o.length!==3)E(id+' seçenek sayısı '+q.o.length+q.q.slice(0,80));const f=[q.a,...q.o].map(x=>{const m=String(x).match(/^\\{(-?)(\\d+)\\/(\\d+)\\}$/);return m?(m[1]?-1:1)*m[2]/m[3]:x});if(new Set(f).size!==f.length)E(id+' eş değer '+[q.a,...q.o])}
 if('n' in q){if(!Number.isFinite(q.n.v))E(id+' sayı');const dec=q.n.d===1||[2,5].reduce((d,p)=>{while(d%p===0)d/=p;return d},q.n.d)===1;const str=q.n.d===1?String(q.n.n):q.n.n+'/'+q.n.d;const pn=parseNum(str);if(!pn||!pn.eq(q.n))E(id+' okuma '+str);if(q.u&&q.n.v<0&&!/°C|metre|puan /.test(q.u))E(id+' negatif '+q.q);if(Math.abs(q.n.n)>1e7||q.n.d>1e4)E(id+' büyük '+str+q.q);if(q.u&&q.n.v===0&&q.u!=='°C')E(id+' sıfır '+q.q)}
 if(q.m&&(new Set(q.m.map(x=>x[1])).size!==q.m.length||new Set(q.m.map(x=>x[0])).size!==q.m.length||q.m.length<2))E(id+' eşleştirme '+JSON.stringify(q.m));
 if(q.ord&&new Set(q.ord).size!==q.ord.length)E(id+' sıra');
 if(q.paint){const p=q.paint;if(p.ans.length>p.R||p.ans[0].length>p.C)E(id+' boya boyut')}
}})})});
WR.forEach((w,i)=>{for(let s=1;s<200;s++){const x=JSON.stringify(w.g(RNG(s*31)));if(/undefined|NaN|Infinity/.test(x))E('W'+i+x.slice(0,200))}});
// en az küp: kaba kuvvetle doğrulama
const brute=(f,s)=>{let best=99;const X=f.length,D=s.length,h=Array(X*D).fill(1);const rec=(i,t)=>{if(t>=best)return;if(i===X*D){for(let x=0;x<X;x++){let m=0;for(let d=0;d<D;d++)m=Math.max(m,h[d*X+x]);if(m!==f[x])return}for(let d=0;d<D;d++){let m=0;for(let x=0;x<X;x++)m=Math.max(m,h[d*X+x]);if(m!==s[d])return}best=t;return}for(let v=1;v<=Math.min(f[i%X],s[i/X|0]);v++){h[i]=v;rec(i+1,t+v)}};rec(0,0);return best};
for(let s=1;s<150;s++){const r=RNG(s),[f,g]=fs2(r,3,r.i(2,3));if(brute(f,g)!==minCubes(f,g))E('enaz '+f+'|'+g)}
// küp açınımları: 11 tane
const S=new Set();const norm=c=>{let b=[];for(let m=0;m<8;m++){let p=c.map(([a,b])=>{for(let i=0;i<m%4;i++)[a,b]=[b,-a];return m>3?[a,-b]:[a,b]});const R=Math.min(...p.map(q=>q[0])),C=Math.min(...p.map(q=>q[1]));b.push(p.map(q=>[q[0]-R,q[1]-C]+'').sort().join(';'))}return b.sort()[0]};for(let s=0;s<3000;s++)S.add(norm(hexo(RNG(s),true)));console.log('açınım çeşidi',S.size);
console.log('soru',cnt,'hata',bad,'kalıp',GEN.flat(2).length)`)();
