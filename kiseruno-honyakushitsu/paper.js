// 紙や石などの背景と枠飾り。異世界写字室と同じ絵
const PAPER=['parch','old','burnt','vellum'];
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
/* ---- backgrounds, drawn from noise */
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function noise(seed){const r=rng(seed),T=Float32Array.from({length:4096},r),q=(x,y)=>T[(x+y*57+((x*y)&31)*131)&4095];
const n=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=q(a,b),s=q(a,b+1);return p+(q(a+1,b)-p)*u+((s+(q(a+1,b+1)-s)*u)-(p+(q(a+1,b)-p)*u))*v};
return(x,y,o=5)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*n(x,y);t+=a;a*=.55;x=x*2.03+17.1;y=y*2.03+9.7}return s/t}}
const PAL={parch:[[236,208,152],[146,92,40]],old:[[206,166,104],[92,54,22]],burnt:[[214,170,104],[52,26,10]],vellum:[[248,240,220],[190,160,112]],stone:[[164,162,156],[66,66,70]],leather:[[122,58,32],[38,15,9]],wood:[[158,106,60],[66,36,17]],night:[[13,17,52],[82,50,138]]};
function tearPath(c,w,h,m,amp,r){const pts=[],N=Math.round((w+h)/7),rough=len=>{const k=[len/9,len/28,4].map(d=>Array.from({length:Math.ceil(len/d)+2},r)),dd=[len/9,len/28,4];return p=>k.reduce((s,a,i)=>{const t=p/dd[i],j=Math.floor(t);return s+(a[j]+(a[j+1]-a[j])*(t-j))*[.5,.3,.2][i]},0)};
const A=[w,h,w,h].map(rough),Q=m+amp*.5,off=(i,p,len)=>Q+(A[i](p)-.5)*amp*1.15*Math.min(1,p/amp/1.5,(len-p)/amp/1.5),st=6*Math.max(1,(w+h)/3000),W=w-2*Q,H=h-2*Q;
for(let p=0;p<W;p+=st)pts.push([Q+p,off(0,p,W)]);for(let p=0;p<H;p+=st)pts.push([w-off(1,p,H),Q+p]);for(let p=0;p<W;p+=st)pts.push([w-Q-p,h-off(2,p,W)]);for(let p=0;p<H;p+=st)pts.push([off(3,p,H),h-Q-p]);
c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
function paint(kind,w,h,o){const cv=mk(w,h),c=cv.getContext('2d'),M=Math.min(w,h);
if(kind==='clear')return cv;
if(kind==='solid'){c.fillStyle=o.bgc;c.fillRect(0,0,w,h);return cv}
if(kind==='image'){if(o.img){const k=Math.max(w/o.img.width,h/o.img.height),a=o.img.width*k,b=o.img.height*k;c.drawImage(o.img,(w-a)/2,(h-b)/2,a,b)}else{c.fillStyle='#ddd';c.fillRect(0,0,w,h)}return cv}
const age=o.age/100,r=rng(o.seed*977+kind.length*31),f=noise(o.seed*13+5),[A,B]=PAL[kind],k=Math.min(1,680/Math.max(w,h)),lw=Math.max(2,Math.round(w*k)),lh=Math.max(2,Math.round(h*k)),lo=mk(lw,lh),lc=lo.getContext('2d'),im=lc.createImageData(lw,lh),D=im.data,u=6/Math.min(lw,lh),paper=PAPER.includes(kind);
const stains=paper?Array.from({length:Math.round(({vellum:1,old:6}[kind]||4)*age*1.5)},()=>[r()*lw*u,r()*lh*u,.25+r()*.65,.5+r()*.5]):[];
for(let y=0,i=0;y<lh;y++)for(let x=0;x<lw;x++,i+=4){const X=x*u,Y=y*u,ed=Math.min(x,y,lw-1-x,lh-1-y)*u/6;let t,l=0;
if(paper){const n=f(X,Y),b=f(X*.45+40,Y*.45+9,3);t=(n-.42)*.75*(.4+age)+Math.max(0,b-.52)*1.7*age+Math.exp(-(ed+(b-.5)*.09)*(kind==='burnt'?13:19))*(.25+.75*age);for(const[a,e,R,q]of stains){const d=Math.hypot(X-a,Y-e)/R+(n-.5)*1.1+(b-.5)*.9;if(d<1.25)t+=q*(d<1?.07:0)+q*.15*Math.exp(-(((d-1)/.045)**2))}l=(f(X*9,Y*9,2)-.5)*13}
else if(kind==='stone'){const n=f(X*1.4,Y*1.4);t=(n-.3)*1.1*(.4+age);l=(f(X*7+.12,Y*7+.12,3)-f(X*7,Y*7,3))*330*(.4+age)}
else if(kind==='leather'){t=(f(X,Y)-.35)*(.5+age)+Math.exp(-ed*9)*.55;l=(f(X*13+.3,Y*13+.3,2)-f(X*13,Y*13,2))*95}
else if(kind==='wood'){const g=f(X*.35,Y*3.2,4);t=.5+.5*Math.sin(g*34+Y*1.5);t=t*.45+(f(X*1.2,Y*22,2)-.3)*.55*(.5+age);const p=(y/lh*4)%1;if(p<.012||p>.988)t+=.9}
else{const n=f(X*.55,Y*.55);t=Math.max(0,n-.42)*2.5*(.4+age);l=y/lh*12}
t=Math.min(1,Math.max(0,t));for(let j=0;j<3;j++)D[i+j]=A[j]+(B[j]-A[j])*t+l;D[i+3]=255}
lc.putImageData(im,0,0);c.imageSmoothingQuality='high';c.drawImage(lo,0,0,w,h);
if(paper){c.lineCap='round';for(let i=0,n=w*h/5200;i<n;i++){const x=r()*w,y=r()*h,a=r()*6.3,L=M*(.006+r()*.02);c.strokeStyle=r()<.5?`rgba(90,50,15,${.05+r()*.1})`:`rgba(255,250,225,${.08+r()*.14})`;c.lineWidth=M*.0009;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*L+L*(r()-.5),y+Math.sin(a)*L+L*(r()-.5),x+Math.cos(a)*L*2,y+Math.sin(a)*L*2);c.stroke()}
if(kind==='old')for(const[v,p]of[[1,1/3],[1,2/3],[0,1/2]]){const at=(v?h:w)*p+(r()-.5)*M*.02,s=M*.018,g=v?c.createLinearGradient(0,at-s,0,at+s):c.createLinearGradient(at-s,0,at+s,0);g.addColorStop(0,'rgba(60,30,8,0)');g.addColorStop(.48,`rgba(60,30,8,${.12+.22*age})`);g.addColorStop(.53,`rgba(255,240,205,${.2+.2*age})`);g.addColorStop(1,'rgba(255,240,205,0)');c.fillStyle=g;v?c.fillRect(0,at-s,w,2*s):c.fillRect(at-s,0,2*s,h)}}
if(kind==='stone')for(let i=0;i<1+5*age;i++){let x=r()<.5?(r()<.5?0:w):r()*w,y=r()<.5?0:h,a=Math.atan2(h/2-y,w/2-x)+(r()-.5);const P=[[x,y]];for(let j=0;j<12+r()*22;j++){a+=(r()-.5)*.9;x+=Math.cos(a)*M*.017;y+=Math.sin(a)*M*.017;P.push([x,y])}for(const[d,s]of[[M*.0016,'rgba(255,255,255,.35)'],[0,'rgba(25,25,28,.75)']]){c.strokeStyle=s;c.lineWidth=M*.0024;c.beginPath();P.forEach((p,j)=>c[j?'lineTo':'moveTo'](p[0]+d,p[1]+d));c.stroke()}}
if(kind==='night')for(let i=0,n=w*h/2600;i<n;i++){const x=r()*w,y=r()*h,z=r()**9,R=M*(.0007+z*.0032);c.fillStyle=`rgba(${225+r()*30|0},${225+r()*30|0},255,${.25+r()*.75})`;c.beginPath();c.arc(x,y,R,0,7);c.fill();if(z>.55){c.fillRect(x-R*7,y-R*.14,R*14,R*.28);c.fillRect(x-R*.14,y-R*7,R*.28,R*14)}}
const g=mk(192,192),gc=g.getContext('2d'),gi=gc.createImageData(192,192);for(let i=0;i<gi.data.length;i+=4){const v=r()<.5?0:255;gi.data[i]=gi.data[i+1]=gi.data[i+2]=v;gi.data[i+3]=r()*(kind==='stone'?34:kind==='night'?8:20)}gc.putImageData(gi,0,0);c.fillStyle=c.createPattern(g,'repeat');c.fillRect(0,0,w,h);
if(paper&&o.torn){const bu=kind==='burnt',seed=r()*1e9|0,m=M*.012,am=M*(bu?.085:.03);
c.save();tearPath(c,w,h,m,am,rng(seed));c.lineJoin='round';for(const[lwd,s]of bu?[...Array.from({length:26},(_,i)=>[.13*(1-i/27),'rgba(28,11,3,.085)']),[.011,'rgba(6,3,2,.9)']]:[[.024,'rgba(110,65,20,.18)'],[.011,'rgba(100,58,18,.28)'],[.004,'rgba(255,244,214,.7)']]){c.strokeStyle=s;c.lineWidth=M*lwd;c.stroke()}
c.globalCompositeOperation='destination-in';c.fillStyle='#000';c.fill();c.restore()}
return cv}
function frame(c,S){const M=Math.min(S.w,S.h),m=M*.062,w=S.w,h=S.h;c.lineWidth=M*.0035;c.lineCap='round';
if(S.fr==='line'||S.fr==='full'){const q=S.fr==='full'?M*.1:0;for(const[d,l]of[[m,.0045],[m+M*.013,.0018]]){c.lineWidth=M*l;if(!q)c.strokeRect(d,d,w-2*d,h-2*d);else{c.beginPath();c.moveTo(d+q,d);c.lineTo(w-d-q,d);c.moveTo(d+q,h-d);c.lineTo(w-d-q,h-d);c.moveTo(d,d+q);c.lineTo(d,h-d-q);c.moveTo(w-d,d+q);c.lineTo(w-d,h-d-q);c.stroke()}}}
if(S.fr==='corner'||S.fr==='full')for(const[x,y,a,b]of[[m,m,1,1],[w-m,m,-1,1],[m,h-m,1,-1],[w-m,h-m,-1,-1]]){c.save();c.translate(x,y);c.scale(a*M/1000,b*M/1000);
for(const f of[0,1]){c.save();if(f)c.transform(0,1,1,0,0,0);c.lineWidth=6;c.beginPath();c.moveTo(14,14);c.bezierCurveTo(50,-4,96,2,112,30);c.bezierCurveTo(122,54,92,68,80,50);c.bezierCurveTo(74,38,88,30,94,40);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(60,4);c.bezierCurveTo(100,-10,140,8,176,0);c.stroke();c.beginPath();c.arc(182,0,5,0,7);c.fill();c.restore()}
c.beginPath();c.moveTo(34,16);c.quadraticCurveTo(36,34,54,36);c.quadraticCurveTo(36,38,34,56);c.quadraticCurveTo(32,38,14,36);c.quadraticCurveTo(32,34,34,16);c.fill();c.restore()}}
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.round(k>0?v+(255-v)*k:v*(1+k)))+')'};
let wear=null,wk='';
// 文字の層 lay を、選んだインクの表現で紙 b の上に重ねる
function inkOn(c,lay,b,S,s){const t=lay.getContext('2d'),M=Math.min(S.w,S.h);
c.clearRect(0,0,S.w,S.h);c.drawImage(b,0,0);
const tint=col=>{const q=mk(S.w,S.h),z=q.getContext('2d');z.drawImage(lay,0,0);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(0,0,S.w,S.h);return q},e=Math.max(1,Math.min(s*.016,M*.004));
if(S.fx==='ink'){const k=[S.w,S.h,S.seed].join();if(k!==wk){wk=k;const f=noise(S.seed+99),W=Math.min(900,S.w),H=Math.round(W*S.h/S.w);wear=mk(W,H);const z=wear.getContext('2d'),im=z.createImageData(W,H);for(let y=0,i=3;y<H;y++)for(let x=0;x<W;x++,i+=4){const a=f(x*.011,y*.011,3),g=f(x*.32,y*.32,2);im.data[i]=255*Math.min(1,Math.max(0,1.12-Math.max(0,a-.42)*1.5-Math.max(0,g-.63)*2.6*a))}z.putImageData(im,0,0)}
t.globalCompositeOperation='destination-in';t.drawImage(wear,0,0,S.w,S.h);c.save();c.globalAlpha=.3;c.filter=`blur(${e*1.3}px)`;c.drawImage(lay,0,0);c.restore();c.globalAlpha=.94;c.drawImage(lay,0,0);c.globalAlpha=1}
else if(S.fx==='metal'){const g=t.createLinearGradient(0,0,S.w*.55,S.h);for(let i=0;i<=8;i++)g.addColorStop(i/8,shade(S.ink,[-.32,.18,.62,.05,-.28,.3,.68,0,-.35][i]));t.globalCompositeOperation='source-in';t.fillStyle=g;t.fillRect(0,0,S.w,S.h);c.save();c.globalAlpha=.75;c.drawImage(tint('#1a0d04'),e,e*1.2);c.globalAlpha=.8;c.drawImage(tint(shade(S.ink,.8)),-e*.55,-e*.6);c.restore();c.drawImage(lay,0,0)}
else if(S.fx==='carve'){c.save();c.globalAlpha=.6;c.drawImage(tint('#ffffff'),e*1.1,e*1.1);c.globalAlpha=.9;c.drawImage(tint('#000000'),-e*.8,-e*.8);c.globalAlpha=.88;c.drawImage(lay,0,0);c.restore()}
else if(S.fx==='glow'){const col=S.ink==='#ffffff'?'#7fb2ff':S.ink;c.save();c.shadowColor=col;for(const q of[.05,.022,.008]){c.shadowBlur=M*q;c.drawImage(lay,0,0)}c.restore();c.globalAlpha=.55;c.drawImage(tint('#ffffff'),0,0);c.globalAlpha=1}
else c.drawImage(lay,0,0);
if(PAPER.includes(S.bg)&&S.torn){c.globalCompositeOperation='destination-in';c.drawImage(b,0,0);c.globalCompositeOperation='source-over'}
}
