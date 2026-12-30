const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const U='file://'+require('path').resolve(__dirname,'../yagiz-matematik-7.html');const er=[];
const c=await b.newContext({viewport:{width:375,height:760},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(U);
// tek soru çözücü (gerçek tıklamalarla)
const solve=async(right)=>{const k=await p.evaluate(()=>{const q=QZ.q,k=kin(q);return{k,i:k==='a'?QZ.o.indexOf(q.a):0,n:k==='n'?(q.dec?N(q.n.v):K(q.n).replace(/[{}]/g,'')):'',m:q.m&&q.m.length,o:q.ord&&q.ord.length,P:q.paint}});
 if(k.k==='a')await p.click(`[data-a=op][data-i="${right?k.i:(k.i+1)%2}"]`);
 if(k.k==='n')await p.fill('#in',right?k.n:'99999/7'.replace('/7',(await p.evaluate(()=>QZ.q.fra))?'/7':''));
 if(k.k==='m')for(let i=0;i<k.m;i++){await p.click(`[data-a=ml][data-i="${i}"]`);await p.click(`[data-a=mr][data-i="${right?i:(i+1)%k.m}"]`)}
 if(k.k==='ord')for(let i=0;i<k.o;i++)await p.click(`[data-a=oa][data-i="${right?i:k.o-1-i}"]`);
 if(k.k==='paint'){const A=k.P.ans;for(let r=0;r<A.length;r++)for(let x=0;x<A[r].length;x++)if(A[r][x])await p.click(`[data-a=cell][data-r="${r}"][data-c="${x}"]`);if(!right)await p.click('[data-a=cell][aria-pressed=true]')}
 return k.k};
// her kalıp: doğru cevap doğru, yanlış cevap yanlış sayılmalı
const L=await p.evaluate(()=>GEN.flatMap((g,t)=>g.flatMap((x,l)=>x.map((_,k)=>[t,l,k]))));const SH=process.argv[2];if(SH==null){console.log('akış');}let n=0;
for(const x of SH==null?[]:L.filter((_,i)=>i%4==SH))for(const right of [true,false]){const s=1000+n;await p.evaluate(([x,s])=>{S.mot=0;S.snd=0;start([[...x,s]],{kind:'k',name:'t',again(){}})},[x,s]);
 const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(w>0)er.push(x+' taşma '+w);
 const cut=await p.evaluate(()=>[...document.querySelectorAll('main svg.fig')].flatMap(s=>{const v=s.viewBox.baseVal;return [...s.querySelectorAll('text')].filter(t=>{const b=t.getBBox();return b.x<-1||b.y<-2||b.x+b.width>v.width+1||b.y+b.height>v.height+3}).map(t=>t.textContent)}));if(right&&cut.length)er.push(x+' kesik yazı '+cut);
 const k=await solve(right);await p.click('[data-a=kontrol]');const r=await p.evaluate(()=>QZ.res[0]);if(r!==right)er.push([x,k,right,'SONUÇ',r].join(' '));n++}
console.log('oynanan',n);if(SH!=null){console.log(er.length,er);return b.close()}
// akış: seviye testi + yıldız + kalıcılık
await p.evaluate(()=>{localStorage.clear();S=fresh();S.snd=0;S.mot=0;save()});await p.goto(U+'#/konu/3');await p.click('[data-a=lv][data-l="0"]');for(let i=0;i<5;i++){await solve(i!==2);await p.click('[data-a=kontrol]');if(i===2)await p.screenshot({path:'p_wrong.png'});await p.click('[data-a=kontrol]')}
await p.screenshot({path:'p_end.png',fullPage:true});await p.reload();console.log(await p.evaluate(()=>[S.best,S.xp,S.wr.length,S.tp]));
await p.goto(U+'#/');await p.click('[data-a=yanlis]');await solve(true);await p.click('[data-a=kontrol]');await p.click('[data-a=kontrol]');console.log('kalan yanlış',await p.evaluate(()=>S.wr.length));
await p.goto(U+'#/sinav');await p.click('[data-k=gd]');for(let i=0;i<30;i++){await solve(i%4>0);await p.click('[data-a=kontrol]')}console.log(await p.evaluate(()=>[S.ex,document.querySelector('h1').textContent]));
await p.goto(U+'#/yazili');for(let i=0;i<10;i++){await p.click(`.wq:nth-of-type(${i+1}) summary`);if(i===3)await p.screenshot({path:'p_yaz.png',fullPage:true});await p.click(`[data-a=puan][data-i="${i}"][data-p="${i<8?10:5}"]`)}console.log(await p.textContent('#wp'));
await p.goto(U+'#/sifre');const v=await p.evaluate(()=>CP.k.map(x=>x.v));for(let i=0;i<v.length;i++){if(i===5)await p.screenshot({path:'p_sif.png'});await p.fill('#c'+i,''+v[i]);await p.click(`.ck form:nth-of-type(${i+1}) .btn`)}console.log(await p.textContent('#ce b'),await p.evaluate(()=>{let bad=0;for(let s=0;s<3000;s++){const c=cipher(RNG(s));for(const k of c.k){const e=k.q.replace(/−/g,'-').replace(/·/g,'*').replace(/÷/g,'/').replace(/\)²/g,')**2').replace(/\{|\}/g,'');if(eval(e)!==k.v)bad++}}return 'şifre hatası '+bad}));
await p.goto(U+'#/karne');await p.screenshot({path:'p_karne.png'});
console.log(er.length,er.slice(0,40));
// görsel döküm
const d=await b.newPage({viewport:{width:1800,height:1000}});await d.goto(U);await d.evaluate(()=>{document.body.innerHTML='<div style="columns:4;column-gap:10px">'+TOP.map((t,i)=>'<article class="les" style="font-size:13px;padding:8px;margin:0 0 8px;break-inside:avoid"><h2>'+i+' '+t.n+'</h2>'+tex(t.les)+'</article>').join('')+'</div>'});await d.screenshot({path:'l.png',fullPage:true});await d.reload();
await d.evaluate(()=>{let h='';for(const [t,l] of [[4,0],[7,1],[9,0],[9,1],[14,0],[14,1],[14,2],[16,0],[16,2]])GEN[t][l].forEach((_,k)=>{const q=make(t,l,k,78+k);if(q.fig)h+=`<div style="width:285px;font-size:13px;border:1px solid #999;padding:4px;background:var(--card)"><b>${t}.${l}.${k}</b> ${tex(q.q)}<div>${q.fig}</div>→ ${ansTxt(q)}</div>`});document.body.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start">'+h+'</div>'});await d.screenshot({path:'g.png',fullPage:true});
const m=await b.newPage({viewport:{width:375,height:760}});await m.goto(U);for(const [n,x] of [['a',[6,1,0]],['b',[4,1,6]],['c',[3,2,6]],['d',[15,2,1]],['e',[7,0,0]]]){await m.evaluate(x=>{S.snd=0;start([[...x,5]],{kind:'k',name:'t'})},x);await m.screenshot({path:`q_${n}.png`})}
await b.close()})();
