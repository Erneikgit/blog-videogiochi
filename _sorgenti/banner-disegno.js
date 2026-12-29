function disegna(cv,T){ // T = verticale (telefono)
const W=cv.width,H=cv.height,c=cv.getContext('2d');let seed=T?21:5;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
const HZ=T?1010:640, GR=T?1290:820;
const lin=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g};
const rad=(x,y,r,st)=>{const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach(([o,k])=>g.addColorStop(o,k));return g};
const glow=(x,y,r,k,op='screen')=>{c.save();c.globalCompositeOperation=op;c.fillStyle=rad(x,y,r,[[0,k],[1,'rgba(0,0,0,0)']]);c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
// cielo
c.fillStyle=lin(0,0,0,HZ+60,[[0,'#0b111d'],[.3,'#182244'],[.55,'#3d3263'],[.75,'#85486c'],[.9,'#d97468'],[1,'#f6bd84']]);c.fillRect(0,0,W,H);
// nebulosa
const nx=T?820:1500, ny=T?170:170;
c.save();c.globalCompositeOperation='screen';c.filter='blur(38px)';
for(let i=0;i<70;i++){const t=R(),x=nx+(t-.5)*(T?1100:1700),y=ny+(t-.5)*(T?-360:-260)+rr(-70,70);c.fillStyle=['rgba(64,120,190,.16)','rgba(150,80,170,.15)','rgba(70,170,190,.10)','rgba(230,120,130,.09)'][i%4];c.beginPath();c.ellipse(x,y,rr(50,190),rr(20,70),rr(-.7,.1),0,7);c.fill()}c.restore();
for(let i=0;i<(T?420:850);i++){const y=Math.pow(R(),1.6)*HZ*.8,x=R()*W,a=(1-y/(HZ*.85))*rr(.25,1),s=R()<.05?rr(1.8,2.8):rr(.5,1.4);c.fillStyle=`rgba(${R()<.3?'190,215,255':'255,243,226'},${a})`;c.beginPath();c.arc(x,y,s,0,7);c.fill();if(s>2.2)glow(x,y,14,'rgba(180,210,255,.45)')}
// pianeta con anelli
const px=T?835:2130,py=T?235:205,pr=T?100:140;
const anello=f=>{c.save();c.translate(px,py);c.rotate(-.36);for(let k=0;k<26;k++){const q=1.35+k*.033;c.strokeStyle=`rgba(${225-k*2},${190-k*2},${175+k},${[.5,.32,.6,.2,.45][k%5]*(k==13||k==14?.1:.75)})`;c.lineWidth=pr*.031;c.beginPath();c.ellipse(0,0,pr*q,pr*q*.24,0,f?0:Math.PI,f?Math.PI:2*Math.PI);c.stroke()}c.restore()};
glow(px,py,pr*2.1,'rgba(90,130,200,.35)');anello(false);
c.save();c.beginPath();c.arc(px,py,pr,0,7);c.clip();c.fillStyle=lin(px-pr,py+pr,px+pr,py-pr,[[0,'#e8a184'],[.35,'#a0637f'],[.7,'#3b3767'],[1,'#141a35']]);c.fillRect(px-pr,py-pr,2*pr,2*pr);
c.filter='blur(5px)';for(let i=0;i<16;i++){c.fillStyle=i%2?'rgba(255,215,190,.11)':'rgba(30,20,60,.16)';c.save();c.translate(px,py);c.rotate(-.36);c.fillRect(-pr*1.2,-pr+i*pr/8+rr(-5,5),pr*2.4,rr(5,17));c.restore()}c.filter='none';
c.fillStyle=rad(px-pr*.55,py+pr*.55,pr*1.95,[[0,'rgba(0,0,0,0)'],[.55,'rgba(8,10,28,.15)'],[1,'rgba(8,10,28,.92)']]);c.fillRect(px-pr,py-pr,2*pr,2*pr);c.restore();
c.save();c.strokeStyle='rgba(255,205,175,.75)';c.lineWidth=2.5;c.filter='blur(1.2px)';c.beginPath();c.arc(px,py,pr-1,1.35,3.5);c.stroke();c.restore();anello(true);
const mx=T?925:1010,my=T?430:95,mr=T?22:26;c.fillStyle=lin(mx-mr,my+mr,mx+mr,my-mr,[[0,'#f3d2b4'],[.6,'#6b628c'],[1,'#1d2443']]);c.beginPath();c.arc(mx,my,mr,0,7);c.fill();
// astronave con scia
{const x=T?850:1610,y=T?545:150,s=T?.8:.95,a=-.27;c.save();c.translate(x,y);c.rotate(a);c.save();c.globalCompositeOperation='screen';c.fillStyle=lin(-560*s,0,0,0,[[0,'rgba(60,130,255,0)'],[.7,'rgba(80,160,255,.28)'],[1,'rgba(200,235,255,.95)']]);c.beginPath();c.moveTo(-560*s,0);c.lineTo(-30*s,-5*s);c.lineTo(-30*s,6*s);c.fill();c.restore();
c.scale(s,s);c.fillStyle=lin(0,-14,0,14,[[0,'#cdd6e6'],[.45,'#76829d'],[1,'#20283f']]);c.beginPath();c.moveTo(78,1);c.quadraticCurveTo(40,-8,4,-9);c.lineTo(-34,-7);c.lineTo(-40,0);c.lineTo(-32,7);c.lineTo(10,8);c.quadraticCurveTo(48,7,78,1);c.fill();
c.fillStyle='#3a4560';c.beginPath();c.moveTo(12,-7);c.lineTo(-30,-32);c.lineTo(-48,-32);c.lineTo(-24,-6);c.fill();c.fillStyle='#1b2236';c.beginPath();c.moveTo(14,6);c.lineTo(-34,30);c.lineTo(-52,29);c.lineTo(-24,5);c.fill();c.fillStyle='#e58378';c.fillRect(-6,-3,30,2.2);c.restore();glow(x-42*s*Math.cos(a),y-42*s*Math.sin(a),46,'rgba(130,200,255,.85)')}
// sole
const sx=T?500:965,sy=HZ-(T?55:105),sr=T?95:92;glow(sx,sy,T?620:820,'rgba(255,170,110,.55)');glow(sx,sy,260,'rgba(255,225,170,.6)');c.fillStyle='#ffe9bf';c.beginPath();c.arc(sx,sy,sr,0,7);c.fill();
// nuvole basse
c.save();c.filter='blur(9px)';for(let i=0;i<34;i++){const y=HZ-rr(30,250);c.fillStyle=['rgba(255,190,150,.20)','rgba(120,60,110,.24)','rgba(240,130,120,.18)'][i%3];c.beginPath();c.ellipse(R()*W,y,rr(90,330),rr(3,12),0,0,7);c.fill()}c.restore();
// montagne
function crinale(base,amp,rug,k1,k2,fondo){let p=[];for(let x=0;x<=W+8;x+=8){let y=0;for(let o=0,f=rug,a=amp;o<6;o++,f*=2.1,a*=.5)y+=a*Math.abs(Math.sin(x*f+o*7.3+base)*Math.sin(x*f*.37+o*1.9));p.push([x,base-y])}c.fillStyle=lin(0,base-amp*1.5,0,fondo,[[0,k1],[1,k2]]);c.beginPath();c.moveTo(0,H);p.forEach(q=>c.lineTo(...q));c.lineTo(W+10,H);c.fill();return p}
crinale(HZ+15,T?95:120,.0052,'#7c4a70','#e08d7b',HZ+50);
// mesa del west
const mesa=(x,y,w,h,k)=>{c.fillStyle=lin(0,y-h,0,y+30,[[0,k],[.55,k],[1,'#c97a74']]);c.beginPath();c.moveTo(x-w*1.1,y+70);c.lineTo(x-w*.78,y);c.lineTo(x-w*.52,y-h*.42);c.lineTo(x-w*.46,y-h*.5);c.lineTo(x-w*.42,y-h*.96);c.lineTo(x-w*.2,y-h);c.lineTo(x-w*.12,y-h*.97);c.lineTo(x+w*.36,y-h*.99);c.lineTo(x+w*.41,y-h*.55);c.lineTo(x+w*.5,y-h*.45);c.lineTo(x+w*.82,y);c.lineTo(x+w*1.1,y+70);c.fill();c.save();c.strokeStyle='rgba(255,190,140,.28)';c.lineWidth=2;for(let i=0;i<7;i++){const a=x-w*.38+i*w*.115;c.beginPath();c.moveTo(a,y-h*.93);c.lineTo(a-3,y-h*rr(.5,.7));c.stroke()}c.restore()};
if(T){mesa(150,HZ+30,200,150,'#6a3a58');mesa(20,HZ+45,130,210,'#573253')}else{mesa(200,HZ+30,300,190,'#6a3a58');mesa(430,HZ+35,120,235,'#5f3556');mesa(860,HZ+30,170,105,'#75415f');mesa(20,HZ+40,150,260,'#4d2d4d')}
// torre di ferro spezzata
{const x=T?790:1735,y=HZ+(T?75:80),h=T?400:430,b=T?88:98;const wd=t=>b*Math.pow(1-t,2.1)+7*(1-t)+2.5,cx=t=>Math.sin(t*2.3)*24*t;
const punto=(t,l,o)=>{const X=cx(t)+l*wd(t),Y=-t*h;return[x+o[0]+X*Math.cos(o[2])-Y*Math.sin(o[2])*1,y+o[1]+X*Math.sin(o[2])+Y*Math.cos(o[2])]};
const tratto=(t0,t1,o,k)=>{c.strokeStyle=k;c.lineCap='round';const n=Math.max(3,Math.round((t1-t0)*32));for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,d=t0+(t1-t0)*(i+1)/n;c.lineWidth=2.3+4*(1-a);[-1,1].forEach(l=>{c.beginPath();c.moveTo(...punto(a,l,o));c.lineTo(...punto(d,l,o));c.stroke()});if(a>.1){c.lineWidth=1.5;c.beginPath();c.moveTo(...punto(a,-1,o));c.lineTo(...punto(d,1,o));c.moveTo(...punto(a,1,o));c.lineTo(...punto(d,-1,o));c.moveTo(...punto(a,-1,o));c.lineTo(...punto(a,1,o));c.stroke()}
 [-.55,.55].forEach(l=>{if(a<.3){c.lineWidth=2;c.beginPath();c.moveTo(...punto(a,l,o));c.lineTo(...punto(d,l,o));c.moveTo(...punto(a,l,o));c.lineTo(...punto(d,Math.sign(l),o));c.stroke()}})}};
const K='#2f2347';glow(x,y-h*.72,190,'rgba(255,120,110,.32)');tratto(0,.56,[0,0,0],K);[.13,.33].forEach(t=>{c.fillStyle=K;const a=punto(t,-1.12,[0,0,0]),d=punto(t,1.12,[0,0,0]);c.fillRect(a[0],a[1]-5,d[0]-a[0],10)});c.lineWidth=6;c.strokeStyle=K;c.beginPath();c.arc(x,y+4,b*.62,Math.PI,0);c.stroke();
tratto(.6,.74,[14,-10,.05],K);tratto(.77,.88,[34,-26,.10],K);tratto(.90,1,[62,-46,.17],K);
for(let i=0;i<46;i++){const a=rr(-.4,2.7),q=rr(20,T?170:150);c.save();c.translate(x+30+Math.cos(a)*q,y-h*.72-Math.sin(a)*q*.8);c.rotate(R()*6);c.fillStyle=K;const s=rr(2,11);c.fillRect(-s,-s*.3,2*s,s*.6);if(i%4==0)c.fillRect(-s*.2,-s,s*.4,2*s);c.restore()}}
// foschia
const nebbia=(y,h,k)=>{c.fillStyle=lin(0,y-h,0,y+h,[[0,'rgba(0,0,0,0)'],[.5,k],[1,'rgba(0,0,0,0)']]);c.fillRect(0,y-h,W,2*h)};
nebbia(HZ+35,95,'rgba(250,165,135,.42)');
// castello su rupe
{const x=T?235:1290,y=HZ+(T?70:75),s=T?.78:1,K='#33264c';c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=lin(0,-190,0,70,[[0,'#3a2a50'],[1,'#6b4468']]);c.beginPath();c.moveTo(-270,75);[[-215,20],[-180,5],[-150,-55],[-118,-72],[-100,-118],[70,-126],[96,-88],[128,-70],[150,-20],[205,12],[270,75]].forEach(q=>c.lineTo(...q));c.fill();
const torre=(tx,b,w,h,r)=>{c.fillStyle=K;c.fillRect(tx-w/2,b-h,w,h+3);c.fillRect(tx-w*.62,b-h-6,w*1.24,9);c.beginPath();c.moveTo(tx-w*.7,b-h-5);c.quadraticCurveTo(tx-w*.16,b-h-r*.45,tx,b-h-r);c.quadraticCurveTo(tx+w*.16,b-h-r*.45,tx+w*.7,b-h-5);c.fill();c.strokeStyle=K;c.lineWidth=2;c.beginPath();c.moveTo(tx,b-h-r+4);c.lineTo(tx,b-h-r-15);c.stroke()};
c.fillStyle=K;c.fillRect(-92,-168,156,60);for(let i=0;i<11;i++)c.fillRect(-92+i*15,-176,8,10);
torre(-86,-112,30,92,62);torre(-46,-120,22,132,58);torre(0,-120,42,176,98);torre(38,-120,20,128,62);torre(66,-116,30,78,56);torre(-118,-70,20,52,40);torre(104,-78,18,50,42);
[[0,-262],[0,-232],[-46,-222],[38,-218],[-86,-180],[66,-172],[-20,-142],[24,-142],[-118,-104],[104,-110]].forEach(([a,b])=>{c.fillStyle='#ffd58f';c.beginPath();c.moveTo(a-3,b+7);c.lineTo(a-3,b);c.quadraticCurveTo(a,b-7,a+3,b);c.lineTo(a+3,b+7);c.fill();glow(a,b,17,'rgba(255,190,110,.55)')});c.restore();
c.strokeStyle='#2d2142';c.lineWidth=2.4;for(let i=0;i<9;i++){const a=x+rr(-190,170)*s,b=y-rr(270,370)*s,q=rr(6,11);c.beginPath();c.moveTo(a-q,b-q*.35);c.quadraticCurveTo(a-q*.4,b-q*.7,a,b);c.quadraticCurveTo(a+q*.4,b-q*.7,a+q,b-q*.35);c.stroke()}}
crinale(HZ+(T?110:95),T?50:55,.0068,'#41294e','#553458',HZ+200);nebbia(HZ+(T?125:110),75,'rgba(190,100,115,.30)');
// bosco
const pino=(x,y,h,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(x,y-h);const n=9;for(let i=1;i<=n;i++){const w=h*.2*i/n;c.lineTo(x+w*rr(.8,1.15),y-h+h*.93*i/n);c.lineTo(x+w*.42,y-h+h*.93*i/n-h*.018)}c.lineTo(x+h*.018,y);c.lineTo(x-h*.018,y);for(let i=n;i>=1;i--){const w=h*.2*i/n;c.lineTo(x-w*.42,y-h+h*.93*i/n-h*.018);c.lineTo(x-w*rr(.8,1.15),y-h+h*.93*i/n)}c.fill()};
for(let x=-20;x<W+30;x+=rr(16,40)){const d=T?1:1;const vicino=T?Math.abs(x-520)/520:Math.min(1,Math.abs(x-1500)/900);pino(x,GR-40+rr(-8,20),rr(60,105)*(0.65+.7*vicino),'#2a2140')}
nebbia(GR-50,60,'rgba(160,85,105,.25)');
// terreno
const suolo=x=>GR+Math.sin(x*.0042+1)*15+Math.sin(x*.013)*5+Math.sin(x*.05)*1.2;
c.fillStyle=lin(0,GR-20,0,H,[[0,'#1d1a2e'],[.4,'#151a27'],[1,'#131b25']]);c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,suolo(x));c.lineTo(W,H);c.fill();
const fx=T?520:1500,fy=suolo(fx)+16;
glow(fx,fy-30,T?420:470,'rgba(255,140,70,.42)');c.save();c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,suolo(x));c.lineTo(W,H);c.clip();c.save();c.translate(fx,fy+4);c.scale(1,.2);c.fillStyle=rad(0,0,360,[[0,'rgba(255,165,90,.75)'],[.4,'rgba(200,90,70,.35)'],[1,'rgba(0,0,0,0)']]);c.fillRect(-400,-400,800,800);c.restore();c.restore();
// erba
for(let x=0;x<W;x+=2.6){const y=suolo(x)+3,h=rr(4,17),d=Math.abs(x-fx);c.strokeStyle=d<230&&R()<.4?'rgba(225,130,90,.55)':'#17182a';c.lineWidth=1.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+rr(-2,3),y-h*.6,x+rr(-6,8),y-h);c.stroke()}
// personaggi: sagoma scura con bordo illuminato dal fuoco
function eroe(x,s,fn,flip){const y=suolo(x)+10,o=new OffscreenCanvas(700,700),k=o.getContext('2d');k.translate(350,560);k.scale(flip?-s:s,s);k.lineCap=k.lineJoin='round';fn(k);const tinta=col=>{const q=new OffscreenCanvas(700,700),z=q.getContext('2d');z.drawImage(o,0,0);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(0,0,700,700);return q};const v=Math.sign(fx-x);c.drawImage(tinta('#ffb277'),x-350+v*1.05,y-560-.5);c.drawImage(tinta('#141322'),x-350-v*1.05,y-560+.5);return y}
const L=(k,w,...p)=>{k.lineWidth=w;k.strokeStyle='#000';k.beginPath();k.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)k.lineTo(p[i],p[i+1]);k.stroke()},P=(k,d)=>{k.fillStyle='#000';k.fill(new Path2D(d))},O=(k,x,y,a,b=a,r=0)=>{k.fillStyle='#000';k.beginPath();k.ellipse(x,y,a,b,r,0,7);k.fill()};
const S=T?1.12:1.3;
// cavallo + cavaliere del west
eroe(T?150:1090,S*1.02,k=>{
 P(k,'M-62-78 C-66-98-46-106-24-102 C-4-98 14-100 30-106 C40-116 50-134 62-146 C66-152 74-155 79-152 L82-160 L86-149 C92-143 98-134 104-124 C107-117 101-111 94-113 C88-115 82-120 76-121 C70-112 62-96 56-84 C52-72 42-66 30-66 C6-60-24-60-44-66 C-54-68-60-72-62-78Z');
 P(k,'M-60-92 C-74-92-80-74-78-50 C-77-38-82-30-84-26 C-72-30-68-44-68-58 C-68-70-64-78-58-80Z');
 P(k,'M60-148 C48-140 38-124 28-104 L40-100 C46-116 56-130 68-140Z');
 L(k,11,-50,-76,-56,-52);L(k,7,-56,-52,-50,-30,-54,-6);L(k,11,-40,-72,-38,-50);L(k,7,-38,-50,-32,-28,-35,-4);L(k,11,40,-76,42,-46);L(k,7,42,-46,41,-24,41,-4);L(k,11,48,-78,56,-52);L(k,7,56,-52,66,-38,60,-22);
 [[-55,-3],[-35,-2],[41,-2]].forEach(q=>k.fillRect(q[0]-5,q[1]-4,11,7));
 L(k,11,0,-104,14,-84,10,-62);L(k,6,10,-62,18,-58);P(k,'M-14-100 L-11-140 Q-9-152 2-153 Q13-152 14-140 L13-98 Q0-92-14-100Z');P(k,'M-14-104 L-20-82 L-4-84 L2-100Z');
 L(k,8,10,-142,22,-124,38,-120);O(k,3,-162,7.5,9);P(k,'M-19-164 Q-10-170-6-169 Q-7-184 0-183 Q3-181 6-183 Q13-184 12-169 Q19-169 26-164 Q14-160 3-161 Q-10-160-19-164Z');L(k,1.6,38,-120,84,-128);L(k,4,-22,-112,20,-96)});
// spadaccino con due lame sulla schiena
eroe(T?345:1335,S,k=>{L(k,13,-6,-66,-9,-34,-11,-3);L(k,13,7,-66,12,-34,14,-3);L(k,9,-11,-3,-4,-1);L(k,9,14,-3,22,-1);P(k,'M-17-116 Q-2-124 15-116 L14-92 L17-58 Q0-52-17-58 L-14-92Z');P(k,'M-16-62 L-20-38 L-5-46 L4-40 L18-40 L16-62Z');O(k,-15,-113,8,7);O(k,14,-113,8,7);L(k,8,-17,-110,-23,-88,-16,-68);L(k,8,16,-110,23,-90,24,-68);O(k,1,-131,8,10);P(k,'M-8-134 Q-9-144 1-144 Q10-143 9-133 L6-138Z');P(k,'M-7-138 Q-16-128-12-116 L-6-122Z');
 L(k,3.6,22,-60,-20,-140);L(k,2.6,-15,-138,-25,-133);L(k,4.4,-20,-140,-26,-151);L(k,3.6,14,-56,-30,-128);L(k,2.6,-24,-128,-34,-121);L(k,4.4,-30,-128,-37,-139)});
// soldato spaziale
const xs=T?690:1665;const ys=eroe(xs,S*1.02,k=>{L(k,15,-8,-64,-12,-34,-13,-5);L(k,15,8,-64,12,-34,13,-5);P(k,'M-22-7 h17 v9 h-19Z');P(k,'M5-7 h17 l3 9 h-20Z');O(k,-12,-36,9,8);O(k,12,-36,9,8);P(k,'M-22-116 Q0-128 22-116 L17-84 L15-60 H-15 L-17-84Z');P(k,'M-34-118 Q-26-130-14-122 L-15-104 L-32-102Z');P(k,'M34-118 Q26-130 14-122 L15-104 L32-102Z');L(k,11,-25,-106,-28,-84);L(k,12,-28,-84,-12,-72);L(k,11,25,-106,28,-86);L(k,12,28,-86,8,-74);P(k,'M-46-66 L-44-73 L-14-82 L22-88 L25-84 L36-86 L37-82 L24-78 L8-72 L4-62 L-3-61 L-2-70 L-24-64 L-44-58Z');P(k,'M-11-126 Q-13-148 0-149 Q13-148 11-126 L6-121 H-6Z')});
{const v=S*1.02;c.save();c.strokeStyle='#9be4ff';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(xs-9*v,ys-136*v);c.lineTo(xs+4*v,ys-136*v);c.stroke();c.fillStyle='#8fd8ff';c.fillRect(xs-4*v,ys-106*v,8*v,2.4*v);c.restore();glow(xs-3*v,ys-136*v,30,'rgba(110,200,255,.8)');glow(xs,ys-105*v,22,'rgba(110,200,255,.5)')}
// duellante con cappotto e stocco
eroe(T?825:1805,S,k=>{L(k,10,-4,-60,-6,-32,-6,-3);L(k,10,6,-60,10,-32,12,-3);L(k,7,-6,-3,-14,-1);L(k,7,12,-3,5,-1);P(k,'M-13-114 Q0-120 13-114 L10-88 Q20-52 34-22 Q20-28 14-20 Q8-34 0-30 Q-8-26-15-18 Q-18-52-10-88Z');P(k,'M10-90 Q30-66 44-34 Q32-40 24-36Z');L(k,7,-12,-109,-24,-94,-36,-82);L(k,7,12,-109,20,-92,12,-78);O(k,0,-127,7,9);P(k,'M-11-131 Q-8-142 4-141 Q17-138 14-131 Q2-129-11-131Z');P(k,'M5-131 Q15-122 12-106 Q8-112 3-118Z');P(k,'M8-118 Q26-116 38-104 Q46-100 52-104 Q42-92 30-98 Q18-108 6-110Z');L(k,2.1,-36,-82,-66,-2);O(k,-37,-80,5,4)});
// ago piantato, filo di seta e campane
{const x=T?925:1985,y=suolo(x)+8;eroe(x,1.1,k=>{L(k,4.6,0,0,16,-112);P(k,'M-3 4 L5-40 L8-40Z');k.lineWidth=3.6;k.strokeStyle='#000';k.beginPath();k.ellipse(17.6,-122,5,11,.14,0,7);k.stroke()});
c.save();c.strokeStyle='rgba(255,244,232,.8)';c.lineWidth=1.3;const ex=x+20,ey=y-134;[[W+10,ey-210,60],[W+10,ey-90,90],[W+10,ey+40,40]].forEach(q=>{c.beginPath();c.moveTo(ex,ey);c.quadraticCurveTo((ex+q[0])/2,(ey+q[1])/2+q[2],q[0],q[1]);c.stroke()});c.restore();
// rovi
const rovo=(p,w)=>{c.strokeStyle='#0e1320';c.lineCap='round';let q=p[0];const B=t=>{const a=1-t;return[a*a*a*p[0][0]+3*a*a*t*p[1][0]+3*a*t*t*p[2][0]+t*t*t*p[3][0],a*a*a*p[0][1]+3*a*a*t*p[1][1]+3*a*t*t*p[2][1]+t*t*t*p[3][1]]};for(let i=1;i<=70;i++){const n=B(i/70);c.lineWidth=w*(1-i/76);c.beginPath();c.moveTo(...q);c.lineTo(...n);c.stroke();if(i%6==0){const a=Math.atan2(n[1]-q[1],n[0]-q[0])+(i%12?1.2:-1.2),l=w*1.25*(1-i/90);c.fillStyle='#0e1320';c.beginPath();c.moveTo(n[0]-w*.3,n[1]);c.lineTo(n[0]+Math.cos(a)*l,n[1]+Math.sin(a)*l);c.lineTo(n[0]+w*.3,n[1]);c.fill()}q=n}return B};
const u=T?.62:1,b1=rovo([[W+30,H],[W-90*u,H-330*u],[W+40*u,GR-420*u],[W-250*u,GR-400*u]],34*u),b2=rovo([[W+40,GR+60],[W-10,GR-150*u],[W-190*u,GR-160*u],[W-150*u,GR-265*u]],20*u);
const campana=(a,b,l,s)=>{c.strokeStyle='rgba(255,240,225,.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(a,b);c.lineTo(a,b+l);c.stroke();c.save();c.translate(a,b+l);c.scale(s,s);c.fillStyle=lin(-14,0,14,0,[[0,'#f0b878'],[.4,'#a5673f'],[1,'#3a2430']]);c.beginPath();c.moveTo(0,-3);c.bezierCurveTo(-11,0,-9,16,-16,27);c.quadraticCurveTo(0,32,16,27);c.bezierCurveTo(9,16,11,0,0,-3);c.fill();c.fillStyle='#2a1c2a';c.beginPath();c.arc(0,31,3.6,0,7);c.fill();c.restore()};
[[.99,62,1.25],[.88,105,.95],[.76,48,1.05]].forEach(([t,l,s])=>{const q=b1(t);campana(q[0],q[1],l*u,s*(T?.85:1))})}
// cactus a sinistra (solo orizzontale)
if(!T){eroe(120,1.55,k=>{L(k,17,0,-12,0,-104);L(k,12,0,-46,-28,-50,-28,-80);L(k,12,0,-34,26,-40,26,-74)});eroe(330,.8,k=>{L(k,15,0,-12,0,-84);L(k,10,0,-40,22,-44,22,-66)})}
// falo'
c.strokeStyle='#241a22';c.lineCap='round';c.lineWidth=11;[[-34,6,26,-6],[34,6,-26,-6],[-20,9,24,7]].forEach(q=>{c.beginPath();c.moveTo(fx+q[0],fy+q[1]);c.lineTo(fx+q[2],fy+q[3]);c.stroke()});
c.save();c.globalCompositeOperation='screen';c.filter='blur(1.4px)';[[30,96,'#d9482f'],[23,74,'#f58a3c'],[15,52,'#ffc766'],[8,30,'#fff3c9']].forEach(([w,h,k])=>{c.fillStyle=k;c.beginPath();c.moveTo(fx-w,fy);c.bezierCurveTo(fx-w*1.3,fy-h*.45,fx-w*.1,fy-h*.5,fx-w*.18,fy-h);c.bezierCurveTo(fx+w*.5,fy-h*.75,fx+w*.35,fy-h*.5,fx+w*.62,fy-h*.62);c.bezierCurveTo(fx+w*1.35,fy-h*.3,fx+w,fy,fx+w*.7,fy);c.closePath();c.fill()});c.restore();glow(fx,fy-35,150,'rgba(255,175,90,.75)');
for(let i=0;i<60;i++){const q=R(),x=fx+(R()-.5)*(40+q*190)+q*40,y=fy-50-q*300;c.fillStyle=`rgba(255,${170+R()*70|0},110,${(1-q)*.95})`;c.beginPath();c.arc(x,y,rr(.8,2.4),0,7);c.fill()}
// petali
for(let i=0;i<(T?60:120);i++){const t=R(),x=(T?760:1800)-t*(T?820:1500)+rr(-60,60),y=HZ-(T?190:210)+Math.sin(t*5)*60+t*(T?120:170)+rr(-70,70),s=rr(3,8.5);c.save();c.translate(x,y);c.rotate(R()*6);c.fillStyle=['#d8434a','#f0716a','#b52f45','#ffb3a4'][i%4];c.globalAlpha=rr(.55,.95);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.9,s,0);c.quadraticCurveTo(0,s*.55,-s,0);c.fill();c.restore()}
// grana + sfumatura verso la pagina
const id=c.getImageData(0,0,W,H),d=id.data;for(let i=0;i<d.length;i+=4){const n=(R()-.5)*13;d[i]+=n;d[i+1]+=n;d[i+2]+=n}c.putImageData(id,0,0);
c.fillStyle=lin(0,H-(T?130:120),0,H,[[0,'rgba(19,27,37,0)'],[1,'#131b25']]);c.fillRect(0,H-140,W,140);}
