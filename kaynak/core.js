/* ---------- rastgele sayı, kesir ve yazım yardımcıları ---------- */
function RNG(seed){let a=seed>>>0;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const r={f,i:(x,y)=>x+Math.floor(f()*(y-x+1)),pick:l=>l[Math.floor(f()*l.length)],
 sh:l=>{l=[...l];for(let n=l.length-1;n>0;n--){const k=Math.floor(f()*(n+1));[l[n],l[k]]=[l[k],l[n]]}return l},
 some:(l,n)=>r.sh(l).slice(0,n),until:(mk,ok)=>{for(let n=0;n<5000;n++){const v=mk();if(ok(v))return v}throw Error('until')}};return r}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const lcm=(a,b)=>a/gcd(a,b)*b;
class Fr{constructor(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(o){o=F(o);return new Fr(this.n*o.d+o.n*this.d,this.d*o.d)} sub(o){o=F(o);return new Fr(this.n*o.d-o.n*this.d,this.d*o.d)}
 mul(o){o=F(o);return new Fr(this.n*o.n,this.d*o.d)} div(o){o=F(o);return new Fr(this.n*o.d,this.d*o.n)}
 neg(){return new Fr(-this.n,this.d)} abs(){return new Fr(Math.abs(this.n),this.d)} get v(){return this.n/this.d} eq(o){o=F(o);return o.n===this.n&&o.d===this.d}}
/* sayı → kesir (ondalık sayılar 6 basamağa kadar) */
function F(n,d){if(n instanceof Fr)return n;if(d!=null)return new Fr(n,d);if(Number.isInteger(n))return new Fr(n,1);return new Fr(Math.round(n*1e6),1e6)}
/* tam/ondalık sayı yazımı: 12 500 ; −3,25 */
function N(x){x=Math.round(x*1e6)/1e6;let [a,b]=Math.abs(x).toString().split('.');if(a.length>4)a=a.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return(x<0?'−':'')+a+(b?','+b:'')}
/* kesir yazımı → {n/d} */
function K(x){x=F(x);return x.d===1?N(x.n):`{${x.n<0?'-':''}${Math.abs(x.n)}/${x.d}}`}
const raw=(n,d)=>`{${n<0?'-':''}${Math.abs(n)}/${d}}`;
function Mx(x){x=F(x);const a=Math.abs(x.n),w=Math.floor(a/x.d),k=a%x.d;if(!k||!w)return K(x);return `{${x.n<0?'-':''}${w} ${k}/${x.d}}`}
const P=x=>{const f=F(x);const s=x instanceof Fr?K(x):N(x);return f.v<0?`(${s})`:s};
const FR=(n,d,m)=>`<span class="fr"><span>${n}</span><i>/</i><span>${d}</span></span>`;
function tex(s){return String(s).replace(/\{(-?)(?:(\d+) (?=\d))?([^{}\/]+)\/([^{}\/]+)\}/g,(_,m,w,n,d)=>`<span class="nb">${m?'−':''}${w||''}${FR(n,d)}</span>`).replace(/~(\d+)~/g,'<span class="dv">$1</span>')}
/* cevap okuma: 3/4 ; -1,25 ; 1 1/2 ; 12 500 */
function parseNum(s){s=s.trim().replace(/[−–]/g,'-').replace(/^\+/,'').replace(/\./g,',');let m;
 if(m=s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/)){if(!+m[4])return null;const v=new Fr(+m[2]*+m[4]+ +m[3],+m[4]);return m[1]?v.neg():v}
 s=s.replace(/\s/g,'');
 if(m=s.match(/^(-?\d+)\/(-?\d+)$/))return +m[2]?new Fr(+m[1],+m[2]):null;
 if(m=s.match(/^(-?)(\d+)(?:,(\d{1,6}))?$/)){const d=10**(m[3]||'').length;const v=new Fr(+m[2]*d+ +(m[3]||0),d);return m[1]?v.neg():v}
 return null}
/* ---------- çizimler ---------- */
const svg=(w,h,body,label='',cls='')=>`<svg class="fig ${cls}" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${label}">${body}</svg>`;
const tx=(x,y,s,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" ${o}>${s}</text>`;
const ln=(a,b,c,d,o='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${o}/>`;
function svgF(x,y,f,o=''){f=F(f);if(f.d===1)return tx(x,y+5,N(f.n),o);const a=Math.abs(f.n)+'',w=Math.max(a.length,(f.d+'').length)*9;
 return tx(x,y,a,o)+`<line class="ink" x1="${x-w/2-1}" y1="${y+4}" x2="${x+w/2+1}" y2="${y+4}"/>`+tx(x,y+19,f.d,o)+(f.n<0?tx(x-w/2-8,y+9,'−',o):'')}
/* sayı doğrusu: lo..hi tam sayılar, her aralık div parça */
function line(lo,hi,div,pts,o={}){const W=460,m=26,u=(W-2*m)/(hi-lo),X=v=>m+(v-lo)*u;let s=ln(6,40,W-6,40,'class="ink"')+`<path class="inkf" d="M2 40l9-5v10zM${W-2} 40l-9-5v10z"/>`;
 for(let k=0;k<=(hi-lo)*div;k++){const v=lo+k/div,big=k%div===0;s+=ln(X(v),big?31:35,X(v),big?49:45,'class="ink"');if(big&&!(o.hide||[]).includes(v))s+=tx(X(v),66,N(v))}
 pts.forEach(p=>{s+=`<circle class="pt" cx="${X(F(p.v).v)}" cy="40" r="5.5"/>`+tx(X(F(p.v).v),23,p.t,'class="b"')});return svg(W,74,s,'Sayı doğrusu. '+(o.label||''))}
/* eş küplerle yapı: h[d][x], d=0 ön sıra */
function cubes(h,o={}){const s=o.s||30,k=.46,D=h.length,X=h[0].length,Z=Math.max(...h.flat()),L=o.lab===false?6:44,U=o.lab===false?-6:-36,H=Z*s+D*s*k+L+26;const px=(x,d)=>L+x*s+d*s*k,py=(z,d)=>H+U-z*s-d*s*k;let b='';
 const poly=(p,c)=>`<path class="${c}" d="M${p.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')}Z"/>`;
 for(let d=D-1;d>=0;d--)for(let x=0;x<X;x++)for(let z=0;z<h[d][x];z++){const a=[px(x,d),py(z,d)],e=[px(x+1,d),py(z,d)],f=[px(x+1,d),py(z+1,d)],g=[px(x,d),py(z+1,d)],e2=[px(x+1,d+1),py(z,d+1)],f2=[px(x+1,d+1),py(z+1,d+1)],g2=[px(x,d+1),py(z+1,d+1)];b+=poly([e,e2,f2,f],'cr')+poly([g,f,f2,g2],'ct')+poly([a,e,f,g],'cf')}
 const W=px(X,D)+(o.lab===false?6:82);if(o.lab!==false)b+=tx(px(X/2,0),H-6,'▲ ÖN','class="dir"')+`<text class="dir" x="${px(X,D/2)+26}" y="${py(.35,D/2)}">◀ SAĞ</text>`;return svg(Math.round(W),Math.round(H),b,'Eş küplerle oluşturulmuş yapı','cube')}
const vFront=h=>h[0].map((_,x)=>Math.max(...h.map(r=>r[x]))),vRight=h=>h.map(r=>Math.max(...r));
const colsToGrid=(c,H=Math.max(...c))=>Array.from({length:H},(_,z)=>c.map(v=>v>=H-z?1:0));
const vTop=h=>[...h].reverse().map(r=>r.map(v=>v?1:0));
const mirror=g=>g.map(r=>[...r].reverse());
function grid(g,o={}){const s=o.s||22,R=g.length,C=g[0].length,p=o.p??1;let b='';for(let r=-p;r<R+p;r++)for(let c=-p;c<C+p;c++){const on=g[r]&&g[r][c];b+=`<rect class="${on?'on':'off'}" x="${(c+p)*s+1}" y="${(r+p)*s+1}" width="${s}" height="${s}"/>`;if(on&&o.t)b+=tx((c+p+.5)*s+1,(r+p+.7)*s+1,o.t(r,c))}return svg((C+2*p)*s+2,(R+2*p)*s+2,b,o.label||'Kareli zeminde görünüm')}
function vis(h){for(let d=0;d<h.length;d++)for(let x=0;x<h[0].length;x++)for(const [ox,od] of [[.5,.5],[.25,.3],[.7,.7]])for(let t=.05;t<4;t+=.05){const X=Math.floor(x+ox+.46*t),D=Math.floor(d+od-t);if(D<0||X>=h[0].length)break;if((X!==x||D!==d)&&h[D][X]>h[d][x]+.46*t)return false}return true}
const conn=h=>{const c=[];h.forEach((r,d)=>r.forEach((v,x)=>v&&c.push([d,x])));if(!c.length)return false;const seen=new Set([c[0]+'']),q=[c[0]];while(q.length){const [d,x]=q.pop();for(const n of c)if(!seen.has(n+'')&&Math.abs(n[0]-d)+Math.abs(n[1]-x)===1){seen.add(n+'');q.push(n)}}return seen.size===c.length};
function build(r,D,X,Z,o={}){return r.until(()=>Array.from({length:D},()=>Array.from({length:X},()=>r.f()<(o.e??.2)?0:r.i(1,Z))),h=>vis(h)&&conn(h)&&h.some(q=>q.some(v=>v>1))&&h.every(q=>q.some(v=>v))&&h[0].every((_,x)=>h.some(q=>q[x]))&&(!o.ok||o.ok(h)))}
const sumH=h=>h.flat().reduce((a,b)=>a+b,0);
/* dikdörtgenler prizması */
function prism(a,b,c,o={}){const M=Math.max(a,b,c),s=130/M,w=Math.max(a*s,34),h=Math.max(c*s,30),q=Math.max(b*s*.5,20),x=54,y=q+14,W=x+w+q+78,H=y+h+34;
 let B=`<path class="cr" d="M${x+w} ${y}l${q} ${-q}v${h}l${-q} ${q}z"/><path class="${o.open?'co':'ct'}" d="M${x} ${y}l${q} ${-q}h${w}l${-q} ${q}z"/><path class="cf" d="M${x} ${y}h${w}v${h}h${-w}z"/>`;
 if(o.water){const k=h*o.water;B+=`<path class="wt" d="M${x} ${y+h-k}h${w}v${k}h${-w}zM${x+w} ${y+h-k}l${q} ${-q}v${k}l${-q} ${q}z"/>`}
 const l=o.l||[a+' cm',b+' cm',c+' cm'];B+=tx(x+w/2,y+h+20,l[0])+`<text x="${x+w+q/2+8}" y="${y+h-q/2+16}">${l[1]}</text>`+`<text x="${x-7}" y="${y+h/2+5}" text-anchor="end">${l[2]}</text>`;return svg(Math.round(W),Math.round(H),B,`Dikdörtgenler prizması: ${l.join(', ')}`,'cube')}
/* birim küplere bölünmüş kutu */
function boxUnits(a,b,c){return cubes(Array.from({length:b},()=>Array(a).fill(c)),{lab:false,s:Math.min(28,Math.floor(150/Math.max(a,b,c)))})}
/* açınım: hücre listesi [r,c] */
function netSvg(cells,o={}){const s=o.s||26,R=Math.max(...cells.map(c=>c[0]))+1,C=Math.max(...cells.map(c=>c[1]))+1;return svg(C*s+4,R*s+4,cells.map(([r,c],i)=>`<rect class="on" x="${c*s+2}" y="${r*s+2}" width="${s}" height="${s}"/>`+(o.t?tx((c+.5)*s+2,(r+.68)*s+2,o.t[i]):'')).join(''),'Yüzey açınımı')}
/* küpü yuvarlayarak katlama: her hücreye gelen yüz numarası (0-1,2-3,4-5 karşılıklı) */
function fold(cells){const id=new Map(cells.map((c,i)=>[c+'',i])),out=Array(cells.length).fill(null),q=[[0,[0,1,2,3,4,5]]];out[0]=0;const seen=new Set([0]);
 /* yön dizisi: alt,üst,kuzey,güney,batı,doğu */
 while(q.length){const [i,[D,U,No,S,W,E]]=q.pop(),[r,c]=cells[i];for(const [n,o] of [[[r-1,c],[No,S,U,D,W,E]],[[r+1,c],[S,No,D,U,W,E]],[[r,c-1],[W,E,No,S,U,D]],[[r,c+1],[E,W,No,S,D,U]]]){const j=id.get(n+'');if(j!=null&&!seen.has(j)){seen.add(j);out[j]=o[0];q.push([j,o])}}}return out}
const isNet=c=>new Set(fold(c)).size===6;
function hexo(r,valid){return r.until(()=>{let c=[[0,0]];while(c.length<6){const [a,b]=r.pick(c),[x,y]=r.pick([[0,1],[1,0],[0,-1],[-1,0]]),n=[a+x,b+y];if(!c.some(q=>q+''===n+''))c.push(n)}const R=Math.min(...c.map(q=>q[0])),C=Math.min(...c.map(q=>q[1]));return c.map(q=>[q[0]-R,q[1]-C]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])},c=>isNet(c)===valid&&Math.max(...c.map(q=>q[0]))<5&&Math.max(...c.map(q=>q[1]))<5&&c.every(([a,b])=>!(c.some(q=>q+''==[a+1,b]+'')&&c.some(q=>q+''==[a,b+1]+'')&&c.some(q=>q+''==[a+1,b+1]+''))))}
/* prizma açınımı (a en, b derinlik, c yükseklik) */
function netP(a,b,c,o={}){const s=150/(2*a+2*b)*2,m=4,X=b*s,Y=b*s,A=a*s,B=b*s,C=c*s,R=(x,y,w,h,k)=>`<rect class="${k}" x="${x+m}" y="${y+m}" width="${w}" height="${h}"/>`;const L=o.l||[a+' cm',b+' cm',c+' cm'];
 return svg(Math.round(2*A+2*B+60),Math.round(2*B+C+30),R(X,0,A,B,'ct')+R(X,Y+C,A,B,'ct')+R(0,Y,B,C,'cr')+R(X+A,Y,B,C,'cr')+R(X,Y,A,C,'cf')+R(X+A+B,Y,A,C,'cf')+tx(m+X+A/2,m+Y+C/2+5,L[0])+`<text x="${m+X+A+6}" y="${m+B/2+5}">${L[1]}</text>`+`<text x="${m+2*A+2*B+5}" y="${m+Y+C/2+5}">${L[2]}</text>`+(o.open?'':''),'Dikdörtgenler prizmasının yüzey açınımı','cube')}
/* grafikler */
function chart(type,lab,val,o={}){const W=460,H=230,l=46,b=40,t=26,mx=o.max||Math.ceil(Math.max(...val)*1.12/ (o.st||5))*(o.st||5),mn=o.min||0,Y=v=>H-b-(v-mn)/(mx-mn)*(H-b-t),st=o.st||5,cw=(W-l-14)/lab.length,X=i=>l+cw*(i+.5);let s='';
 for(let v=mn;v<=mx+1e-9;v+=st)s+=ln(l,Y(v),W-10,Y(v),'class="gl"')+`<text x="${l-6}" y="${Y(v)+4}" text-anchor="end" class="sm">${N(v)}</text>`;
 if(o.band)s+=`<rect class="band" x="${l}" y="${Y(o.band[1])}" width="${W-l-10}" height="${Y(o.band[0])-Y(o.band[1])}"/>`;
 if(type==='bar')val.forEach((v,i)=>s+=`<rect class="bar" x="${X(i)-cw*.3}" y="${Y(v)}" width="${cw*.6}" height="${Y(mn)-Y(v)}"/>`);
 else s+=`<polyline class="pl" points="${val.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`+val.map((v,i)=>`<circle class="pt" cx="${X(i)}" cy="${Y(v)}" r="4.5"/>`).join('');
 if(o.avg!=null)s+=ln(l,Y(o.avg),W-10,Y(o.avg),'class="avg"');
 if(o.vals!==false)val.forEach((v,i)=>s+=tx(X(i),Y(v)-8,N(v),'class="b"'));
 lab.forEach((x,i)=>s+=tx(X(i),H-b+18,x,'class="sm"'));s+=ln(l,H-b,W-8,H-b,'class="ink"')+ln(l,t-8,l,H-b,'class="ink"')+`<text x="4" y="12" class="sm">${o.y||''}</text>`;return svg(W,H,s,(o.y||'Grafik')+': '+lab.map((x,i)=>x+' '+(o.vals===false?'':N(val[i]))).join(', '))}
function table(h,rows){return `<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${tex(x)}</td>`).join('')}</tr>`).join('')}</table></div>`}
/* dereceli silindir */
function cyl(v,mx,st,obj){let s='',x=30,h=130,y0=150,Y=q=>y0-q/mx*h;s+=`<rect class="wt" x="${x}" y="${Y(v)}" width="60" height="${y0-Y(v)}"/>`;if(obj)s+=`<path class="stone" d="M44 148q-6-12 6-17q16-7 25 3q8 10 0 14z"/>`;s+=`<path class="ink nf" d="M${x} 10V${y0}H${x+60}V10"/>`;for(let q=st;q<=mx;q+=st)s+=ln(x,Y(q),x+12,Y(q),'class="ink"')+`<text x="${x+68}" y="${Y(q)+4}" class="sm">${N(q)} mL</text>`;return svg(150,160,s,`Dereceli silindir: ${v} mL`)}
/* açı ve orta dikme çizimleri */
function angle(parts,o={}){const cx=60,cy=150,R=190,tot=parts.reduce((a,p)=>a+p.a,0);let a0=0,s='';const pt=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)],sc=tot>90?.62:tot>45?.66:.8,ox=tot>90?95:0;
 const ray=(a,n)=>{const [x,y]=pt(a,R*sc);const [u,v]=pt(a,R*sc+14);return ln(cx+ox,cy,x+ox,y,'class="ink"')+tx(u+ox,v+5,n,'class="b"')};s+=ray(0,o.n?.[0]||'B');parts.forEach((p,i)=>{const m=a0+p.a/2,r=44+(i%2)*12,[x,y]=pt(a0,r),[x2,y2]=pt(a0+p.a,r),[tx1,ty]=pt(m,r+22);s+=`<path class="arc" d="M${x+ox} ${y}A${r} ${r} 0 0 0 ${x2+ox} ${y2}"/>`+(p.t?tx(tx1+ox+4,ty+5,p.t):'');a0+=p.a;s+=ray(a0,o.n?.[i+1]||'')});return svg(300,172,s+tx(cx+ox-10,cy+14,o.v||'O','class="b"'),'Açı çizimi')}
function perp(o={}){const c=120,a=60,b=220,r=o.r||100,m=(a+b)/2,dy=r>80?Math.sqrt(r*r-80*80):0;let s=ln(a,c,b,c,'class="ink w2"')+`<circle class="pt" cx="${a}" cy="${c}" r="4"/><circle class="pt" cx="${b}" cy="${c}" r="4"/>`+tx(a-13,c+16,'A','class="b"')+tx(b+13,c+16,'B','class="b"');
 if(o.arc!==false){const ar=(x,sg)=>{const an=50*Math.PI/180;return `<path class="arc" d="M${x+sg*r*Math.cos(an)} ${c-r*Math.sin(an)}A${r} ${r} 0 0 ${sg>0?1:0} ${x+sg*r*Math.cos(an)} ${c+r*Math.sin(an)}"/>`};s+=ar(a,1)+ar(b,-1)}
 if(dy&&!o.noline)s+=ln(m,c-dy-22,m,c+dy+22,'class="avg"')+`<path class="ink nf" d="M${m} ${c-11}h11v11"/>`;if(o.k)s+=tx(m+14,c+18,o.k,'class="b"');
 if(o.p){s+=ln(a,c,m,40,'class="arc"')+ln(b,c,m,40,'class="arc"')+`<circle class="pt" cx="${m}" cy="40" r="4.5"/>`+tx(m+14,38,o.p,'class="b"')+(o.pa?tx(78,72,o.pa):'')}
 if(o.ab)s+=tx(o.p||o.k?(a+m)/2:m-32,c+20,o.ab);return svg(280,240,s,'Orta dikme çizimi')}
/* ---------- soru kayıt sistemi ---------- */
const TOP=[];const GEN=[];/* GEN[konu][seviye]=[fn] */
function topic(t){TOP.push(t);GEN.push([[],[],[]])}
function add(l,...f){GEN[GEN.length-1][l].push(...f.map(x=>typeof x==='function'?x:()=>({...x})))}
const D=(q,ok,s)=>({q,a:ok?'Doğru':'Yanlış',o:[ok?'Yanlış':'Doğru'],few:1,tf:1,s:[s]});
const Q=(q,a,o,s,x={})=>({q,a,o,s:[].concat(s),...x});
/* sayısal seçenekler: yetmezse yakın değerlerle tamamlar */
function mcN(r,q,v,dis,s,x={}){const f=x.f||(y=>y instanceof Fr?K(y):N(y)),a=f(v),o=[...new Set(dis.map(f))].filter(y=>y!==a);let n=0;while(o.length<3&&n++<200){const e=f(v instanceof Fr?v.add(F(r.pick([-3,-2,-1,1,2,3]),r.pick([1,v.d]))):v+r.pick([-4,-3,-2,-1,1,2,3,4])*(x.step||1));if(e!==a&&!o.includes(e))o.push(e)}return{q,a,o:o.slice(0,3),s:[].concat(s),...x}}
const num=(q,n,s,x={})=>({q,n:F(n),s:[].concat(s),...x});
function make(t,l,k,seed){const q=GEN[t][l][k](RNG(seed));q.t=t;q.l=l;q.k=k;q.seed=seed;return q}
