/* ---------- sprites: everything drawn in code ---------- */
const K=2,HD=84;
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));a=p(a);b=p(b);return"#"+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,0)).join("")};
const lt=(c,t)=>mix(c,"#fff6dc",t),dk=(c,t)=>mix(c,"#3a2338",t);
const CLAY="#dfae78",SAND="#ecc993",TURQ="#1fa3a6",LAP="#23609c",WOODC="#8d5c36",SNOW="#f3f8fa",REDC="#c22f49";
let g,S=1,win=false;
const P=(u,v,h=0)=>[(u-v)*32+S*32+4,(u+v)*16-h+HD];
function poly(p,f,st){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.stroke()}}
function box(a,b,c,d,h0,h1,col,top){
 poly([P(a,d,h0),P(c,d,h0),P(c,d,h1),P(a,d,h1)],col);
 poly([P(c,d,h0),P(c,b,h0),P(c,b,h1),P(c,d,h1)],dk(col,.3));
 poly([P(a,b,h1),P(c,b,h1),P(c,d,h1),P(a,d,h1)],win&&top!==0?SNOW:top||lt(col,.4))}
function shadow(a,b,c,d,l=.45){poly([P(a,b),P(c,b),P(c+l,b-.05),P(c+l,d),P(c,d+.06),P(a,d+.06)],"#3a233830")}
/* arch on left (v=const) or right (u=const) face */
function arch(f,c,w,at,h0,h,col){const q=(t,z)=>f?P(at,c-t,z):P(c+t,at,z);const a=q(-w/2,h0),b=q(-w/2,h0+h*.6),t=q(0,h0+h),d=q(w/2,h0+h*.6),e=q(w/2,h0);
 g.beginPath();g.moveTo(...a);g.lineTo(...b);g.quadraticCurveTo(b[0],t[1]+h*.12,...t);g.quadraticCurveTo(d[0],t[1]+h*.12,...d);g.lineTo(...e);g.closePath();g.fillStyle=col;g.fill()}
function dome(u,v,r,h,col,tall=1.25){const[x,y]=P(u,v,h),a=r*45,b=a*.5,H=a*tall;const gr=g.createLinearGradient(x-a,0,x+a,0);gr.addColorStop(0,lt(col,.45));gr.addColorStop(.45,col);gr.addColorStop(1,dk(col,.42));
 g.beginPath();g.moveTo(x-a,y);g.bezierCurveTo(x-a*1.12,y-H*.65,x-a*.4,y-H*.86,x,y-H*1.08);g.bezierCurveTo(x+a*.4,y-H*.86,x+a*1.12,y-H*.65,x+a,y);g.ellipse(x,y,a,b,0,0,Math.PI);g.fillStyle=gr;g.fill();
 g.strokeStyle=dk(col,.3)+"66";g.lineWidth=.8;for(const k of[-.5,0,.5]){g.beginPath();g.moveTo(x+a*k,y+b*Math.sqrt(1-k*k));g.quadraticCurveTo(x+a*k*1.15,y-H*.6,x,y-H*1.08);g.stroke()}
 if(win){g.fillStyle=SNOW;g.beginPath();g.ellipse(x-a*.12,y-H*.82,a*.46,H*.2,-.2,0,7);g.fill()}
 g.strokeStyle="#f3c74d";g.lineWidth=1.6;g.beginPath();g.moveTo(x,y-H*1.05);g.lineTo(x,y-H*1.08-6);g.stroke()}
function cyl(u,v,r,h0,h1,col){const[x,y]=P(u,v,h0),a=r*45,b=a*.5,H=h1-h0;const gr=g.createLinearGradient(x-a,0,x+a,0);gr.addColorStop(0,lt(col,.35));gr.addColorStop(1,dk(col,.35));
 g.fillStyle=gr;g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI);g.lineTo(x-a,y-H);g.ellipse(x,y-H,a,b,0,Math.PI,0,true);g.closePath();g.fill();g.fillStyle=lt(col,.5);g.beginPath();g.ellipse(x,y-H,a,b,0,0,7);g.fill()}
function band(u,v,r,h,w,col){const[x,y]=P(u,v,h),a=r*45,b=a*.5;g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI);g.lineTo(x-a,y-w);g.ellipse(x,y-w,a,b,0,Math.PI,0,true);g.closePath();g.fill()}
const line=(a,b,c,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const dot=(p,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()};
function beams(a,c,d,h){for(let u=a+.1;u<c;u+=.16)dot(P(u,d,h),1.2,"#6d4326")}
function awn(a,b,c,d,h,col){const n=4;for(let i=0;i<n;i++){const x=a+(c-a)*i/n,y=a+(c-a)*(i+1)/n;poly([P(x,b,h+9),P(y,b,h+9),P(y,d,h),P(x,d,h)],i%2?"#fff6e4":col)}for(const u of[a,c])line(P(u,d),P(u,d,h),"#6d4326",1.6)}
function tree(u,v,z,c){const[x,y]=P(u,v);g.fillStyle="#3a233830";g.beginPath();g.ellipse(x+5*z,y+1,11*z,5*z,0,0,7);g.fill();line([x,y],[x,y-13*z],"#7a4f31",3*z);if(!c){for(const k of[-1,1,-.5,.6])line([x,y-9*z],[x+8*k*z,y-(20+3*k)*z],"#7a4f31",1.3*z);if(win)dot([x,y-21*z],2*z,SNOW);return}
 for(const[a,b,r,t]of[[4,-15,8,-1],[-5,-17,8,0],[1,-24,8.5,1]])dot([x+a*z,y+b*z],r*z,t<0?dk(c,.28):t?lt(c,.2):c);if(win)dot([x-1*z,y-28*z],5*z,SNOW)}
function cowG(x,y,c,f=1,z=1){g.save();g.translate(x,y);g.scale(f*z,z);g.fillStyle="#3a233833";g.beginPath();g.ellipse(0,0,9,3,0,0,7);g.fill();
 g.fillStyle=dk(c,.35);for(const a of[-5,-2.6,3,5])g.fillRect(a,-5,1.6,5);g.fillStyle=c;g.beginPath();g.ellipse(0,-7.5,7.6,4.2,0,0,7);g.fill();g.fillStyle="#fff8ea";g.beginPath();g.ellipse(-2,-8.5,2.8,2.2,.4,0,7);g.fill();g.beginPath();g.ellipse(3.4,-5.6,2,1.4,0,0,7);g.fill();
 g.fillStyle=c;g.beginPath();g.ellipse(9,-10,3.4,2.5,.5,0,7);g.fill();g.fillStyle="#f5c9b4";g.beginPath();g.arc(11.3,-8.8,1.5,0,7);g.fill();g.strokeStyle="#f7ecd2";g.lineWidth=1.1;g.beginPath();g.moveTo(7.6,-12);g.quadraticCurveTo(6.6,-15,8.8,-15.4);g.moveTo(9.8,-12);g.quadraticCurveTo(11.6,-14,11,-15.6);g.stroke();g.strokeStyle=c;g.beginPath();g.moveTo(-7.4,-9);g.lineTo(-9.4,-4);g.stroke();g.restore()}
function fence(){for(const[a,b,c,d]of[[.06,.06,1.94,.06],[.06,.06,.06,1.94],[.06,1.94,1.94,1.94],[1.94,.06,1.94,1.94]]){for(const h of[4,8])line(P(a,b,h),P(c,d,h),"#a8733f",1.4);for(let i=0;i<=5;i++){const p=P(a+(c-a)*i/5,b+(d-b)*i/5);line(p,[p[0],p[1]-10],"#7a4f31",2)}}}
function plot(c){poly([P(.04,.04),P(1.96,.04),P(1.96,1.96),P(.04,1.96)],win?"#dfe5e2":c,"#7a4f3155")}
function turret(u,v){cyl(u,v,.25,5,42,SAND);band(u,v,.255,30,5,LAP);for(const[a,b]of[[-.16,.1],[.02,.18],[.16,.02]])box(u+a-.05,v+b-.05,u+a+.05,v+b+.05,42,47,SAND);const p=P(u,v,42);line(p,[p[0],p[1]-22],WOODC,1.8);poly([[p[0],p[1]-22],[p[0]+13,p[1]-18],[p[0],p[1]-13]],REDC)}
const ART={
saroy(){shadow(.2,.3,2.8,2.8,.5);box(.1,.1,2.9,2.9,0,5,SAND);box(.35,.35,2.6,2.5,5,34,CLAY);
 for(const[u,v]of[[.45,.45],[2.5,.45]])turret(u,v);
 cyl(1.45,1.35,.72,34,46,SAND);band(1.45,1.35,.725,38,5,LAP);dome(1.45,1.35,.72,46,TURQ,1.05);
 for(const u of[.62,2.3])arch(0,u,.34,2.5,7,20,"#7b4a3a");for(const v of[.8,1.4,2])arch(1,v,.34,2.6,7,20,"#64394a");
 box(.95,2.3,2,2.72,5,50,SAND);poly([P(1.0,2.72,7),P(1.95,2.72,7),P(1.95,2.72,47),P(1,2.72,47)],LAP);arch(0,1.475,.78,2.72,6,38,TURQ);arch(0,1.475,.6,2.72,5,30,"#17474f");arch(0,1.475,.26,2.72,5,17,"#f3c74d");
 for(const[u,v]of[[.45,2.45],[2.55,2.45]])turret(u,v)},
uy(q){const l=q>=4,v=q%4,c=[CLAY,SAND,"#d69c69","#e6bd88"][v],h=l?34:19;shadow(.14,.14,.86,.86,.3);box(.12,.12,.88,.88,0,h,c);beams(.12,.88,.88,h-3);
 arch(0,.36,.2,.88,0,13,[LAP,"#7a4a2c",TURQ,REDC][v]);poly([P(.6,.88,7),P(.76,.88,7),P(.76,.88,13),P(.6,.88,13)],"#5c3a3a");arch(1,.5,.18,.88,5,9,"#5c3a4a");
 if(l){for(const u of[.3,.6])arch(0,u+.05,.16,.88,20,9,"#5c3a3a");arch(1,.5,.5,.88,19,11,WOODC)}
 if(v==1)dome(.5,.5,.25,h,win?SNOW:lt(c,.2),.9);else if(v==2)box(.2,.2,.5,.5,h,h+8,c);else if(v==3){for(const[a,b]of[[.3,.4],[.5,.35],[.45,.6]])dot(P(a,b,h+2),3,"#ef8f33")}else awn(.2,.25,.7,.7,h+6,REDC)},
wood(){shadow(.1,.1,.6,.7);box(.1,.1,.62,.66,0,14,"#a87244");poly([P(.04,.7,13),P(.68,.7,13),P(.68,.38,25),P(.04,.38,25)],win?SNOW:"#7a4f31");poly([P(.68,.7,13),P(.68,.05,13),P(.68,.38,25)],"#8d5c36");arch(0,.34,.2,.66,0,10,"#4c3030");for(const[a,h]of[[.72,3],[.84,3],[.78,8]]){const p=P(a,.92,h);line(p,P(a,.35,h),"#8d5c36",6);dot(p,3,"#eac794")}},
stone(){shadow(.3,.2,.9,.9);for(const[u,v,s,h]of[[.3,.3,.22,16],[.68,.3,.2,10],[.3,.72,.18,8]])box(u-s,v-s,u+s,v+s,0,h,"#a9b3b0");line(P(.62,.85),P(.62,.85,34),WOODC,2.5);line(P(.62,.85,34),P(.2,.6,30),WOODC,2.5);line(P(.2,.6,30),P(.2,.6,17),"#4c3030",1);box(.7,.7,.92,.92,0,7,"#c6cfcc")},
brick(){shadow(.2,.2,.8,.8);box(.1,.1,.9,.9,0,4,"#c98255");cyl(.42,.42,.3,4,18,"#c46f48");dome(.42,.42,.3,18,"#c46f48",1);arch(0,.4,.22,.76,2,12,"#3a2338");dot(P(.4,.76,5),2.6,"#ffb347");for(let i=0;i<3;i++)box(.68,.3+i*.2,.88,.44+i*.2,4,10,"#dd8558")},
ombor(){shadow(.2,.2,1.8,1.8);box(.15,.15,1.85,1.6,0,28,SAND);beams(.15,1.85,1.6,25);for(const u of[.5,1,1.5])arch(0,u,.34,1.6,0,20,WOODC);for(const v of[.5,1.1])arch(1,v,.3,1.85,4,16,"#7a4f31");for(const u of[.6,1.4])dome(u,.85,.36,28,win?SNOW:CLAY,.8);for(const[u,v]of[[.3,1.8],[.5,1.85],[1.6,1.8]]){dot(P(u,v,4),5,"#e4cf9f");dot(P(u,v,9),1.6,WOODC)}},
wheat(q){plot("#b78350");for(let r=.15;r<1.95;r+=.22){if(win)continue;for(let u=.12;u<1.92;u+=.1){const p=P(u,r),h=[2,6,11,14][q],c=["#8fa640","#8fb544","#c6bd45","#eebb3a"][q];line(p,[p[0]+1,p[1]-h],c,1.5);if(q==3)dot([p[0]+1,p[1]-h],1.4,"#fbd767")}}},
paxta(q){plot("#a9774d");for(let r=.2;r<1.9;r+=.28){if(win)continue;for(let u=.16;u<1.9;u+=.2){const p=P(u,r);dot([p[0],p[1]-3],[1.6,3,4,4][q],"#5f8f45");if(q>1)for(const[a,b]of[[-2,-5],[2,-4],[0,-8]])if(q==3||a>0)dot([p[0]+a,p[1]+b],2,"#fff")}}},
bog(q){plot("#9fb35c");const c=[(win?"":"#7fae4c"),"#6ba044","#6ba044","#79a144"][q];for(const[u,v]of[[.4,.4],[1.1,.35],[1.6,.5],[.4,1.1],[1.05,1.05],[1.6,1.2],[.5,1.65],[1.2,1.7]]){tree(u,v,.8,win?"":q==0?"#f2b9c5":c);if(q==3&&!win)for(const[a,b]of[[-5,-17],[3,-12],[2,-21],[-1,-13]]){const p=P(u,v);dot([p[0]+a,p[1]+b],1.8,"#ff9a3c")}}},
tut(q){plot("#a6ad63");for(const[u,v]of[[.35,.4],[.35,1],[.35,1.6],[1,1.7],[1.65,1.7]])tree(u,v,.75,win?"":"#4c8a4a");box(.8,.3,1.75,1.1,0,18,SAND);poly([P(.74,1.14,17),P(1.82,1.14,17),P(1.82,.7,28),P(.74,.7,28)],win?SNOW:"#b98a4e");poly([P(1.82,1.14,17),P(1.82,.26,17),P(1.82,.7,28)],"#c99a5c");arch(0,1.05,.2,1.1,0,12,LAP);for(let i=0;i<=q;i++)dot(P(1.3+i*.12,1.2,3),2.6,"#fff8df")},
sigir(){plot("#b5b867");box(.15,.15,1.2,.75,0,18,"#b87c4b");poly([P(.1,.8,17),P(1.26,.8,17),P(1.26,.45,30),P(.1,.45,30)],win?SNOW:"#8c4a3a");poly([P(1.26,.8,17),P(1.26,.1,17),P(1.26,.45,30)],"#9c6840");arch(0,.65,.4,.75,0,14,"#4c3030");fence();box(1.45,.3,1.75,.6,0,9,"#e0b94c");box(.3,1.6,.85,1.75,0,4,WOODC,TURQ)},
novvoy(){shadow(.12,.12,.88,.7);box(.1,.1,.9,.62,0,21,"#e6bd88");beams(.1,.9,.62,18);arch(0,.3,.2,.62,0,14,"#7a4a2c");awn(.48,.62,.9,.86,14,REDC);dome(.7,.36,.17,21,CLAY,1);cyl(.3,.82,.14,0,10,"#b9683f");dot(P(.3,.82,10),4,"#ff9a3c");for(const u of[.58,.7,.82])dot(P(u,.78,8),3,"#f0b867")},
toquv(){shadow(.1,.1,.9,.9);box(.1,.1,.9,.8,0,22,SAND);beams(.1,.9,.8,19);arch(0,.28,.2,.8,0,14,TURQ);["#4c8fc4","#f3c74d",REDC].forEach((c,i)=>poly([P(.46+i*.14,.82,18),P(.57+i*.14,.82,18),P(.57+i*.14,.82,3),P(.46+i*.14,.82,3)],c));box(.2,.2,.55,.55,22,28,"#fff6e4")},
atlas(){shadow(.1,.1,.9,.9);box(.1,.1,.9,.9,0,26,"#e6bd88");band(.5,.5,0,0,0,TURQ);poly([P(.1,.9,21),P(.9,.9,21),P(.9,.9,25),P(.1,.9,25)],LAP);arch(0,.5,.34,.9,0,18,TURQ);arch(0,.5,.2,.9,0,13,"#17474f");for(const u of[.2,.8])poly([P(u-.07,.91,19),P(u+.07,.91,19),P(u+.07,.91,4),P(u-.07,.91,4)],u<.5?REDC:"#f3c74d");dome(.5,.5,.3,26,REDC)},
iron(){shadow(.2,.2,.9,.8);for(const[u,v,s,h]of[[.35,.3,.28,24],[.74,.35,.2,14]])box(u-s,v-s,u+s,v+s,0,h,"#a5705c");arch(0,.35,.34,.58,0,17,"#2b1c28");line(P(.18,.6),P(.18,.6,15),WOODC,2.4);line(P(.52,.6),P(.52,.6,15),WOODC,2.4);line(P(.18,.6,15),P(.52,.6,15),WOODC,2.4);box(.55,.7,.85,.9,2,8,"#6f7f8c","#a5705c")},
temir(){shadow(.1,.1,.9,.7);box(.1,.1,.75,.7,0,20,"#b98f74");arch(0,.4,.4,.7,0,15,"#3a2338");dot(P(.4,.7,4),4.5,"#ff8a2c");dot(P(.4,.7,4),2.2,"#ffe08a");box(.14,.14,.34,.34,20,38,"#9a6a58");box(.74,.76,.92,.88,0,8,"#59656e")},
bozor(){plot(win?"#dfe5e2":"#e5c48c");for(const[a,b,c]of[[.15,.2,REDC],[1.1,.2,"#2f7fb0"],[.15,1.1,"#e59a2c"],[1.1,1.1,TURQ]]){shadow(a,b,a+.7,b+.6,.2);box(a+.05,b+.3,a+.65,b+.55,0,7,WOODC);[["#ef8f33"],["#c22f49"],["#7fae4c"],["#f0c143"]].forEach((q,i)=>dot(P(a+.14+i*.14,b+.45,9),3,q[0]));awn(a,b+.05,a+.7,b+.6,20,c)}},
karvon(){shadow(.1,.1,1.9,1.9);box(.08,.08,1.92,1.92,0,24,CLAY,0);poly([P(.4,.4,24),P(1.6,.4,24),P(1.6,1.6,24),P(.4,1.6,24)],"#b98457");poly([P(.4,.4,24),P(1.6,.4,24),P(1.6,.4,12),P(.4,.4,12)],"#cf9a66");for(const u of[.6,.95,1.3])arch(0,u,.22,.4,11,11,"#5c3a3a");if(win)poly([P(.08,.08,24.5),P(1.92,.08,24.5),P(1.92,.38,24.5),P(.08,.38,24.5)],SNOW);
 for(const u of[.35,1.6])arch(0,u,.28,1.92,3,15,"#7a4a3a");for(const v of[.4,.95,1.5])arch(1,v,.3,1.92,3,15,"#64394a");box(.66,1.7,1.3,1.98,0,36,SAND);arch(0,.98,.48,1.98,0,30,LAP);arch(0,.98,.34,1.98,0,23,"#3a2a38");for(const[u,v]of[[.12,1.88],[1.88,1.88],[1.88,.12]]){cyl(u,v,.13,0,34,SAND);dome(u,v,.13,34,TURQ)}},
quduq(){cyl(.5,.5,.28,0,9,"#b9c0ba");const[x,y]=P(.5,.5,9);g.fillStyle="#1d7f93";g.beginPath();g.ellipse(x,y,9,4.5,0,0,7);g.fill();line(P(.2,.6),P(.2,.6,28),WOODC,2.5);line(P(.8,.4),P(.8,.4,28),WOODC,2.5);poly([P(.1,.8,26),P(.9,.6,26),P(.86,.4,35),P(.14,.5,35)],win?SNOW:"#b9683f");line(P(.5,.5,30),P(.5,.5,14),"#4c3030",1);},
sardoba(){shadow(.1,.1,.9,.9);cyl(.48,.48,.44,0,9,SAND);dome(.48,.48,.43,9,"#d8a670",.95);box(.34,.72,.62,.98,0,18,CLAY);arch(0,.48,.18,.98,0,13,"#1d7f93")},
choy(){shadow(.1,.1,.9,.9);box(.1,.1,.9,.45,0,20,"#e6bd88");arch(0,.3,.16,.45,0,13,LAP);arch(0,.68,.16,.45,0,13,LAP);box(.14,.5,.88,.88,0,5,WOODC,REDC);box(.4,.6,.62,.76,5,8,"#8d5c36","#fff6e4");dot(P(.5,.68,10),2.4,LAP);for(const u of[.14,.5,.88])line(P(u,.9),P(u,.9,24),"#6d4326",2);poly([P(.06,.96,23),P(.96,.96,23),P(.96,.4,27),P(.06,.4,27)],win?SNOW:TURQ);},
hammom(){shadow(.1,.1,.9,.9);box(.08,.08,.92,.92,0,13,SAND);arch(0,.5,.24,.92,0,12,LAP);for(const[u,v,r]of[[.3,.3,.17],[.72,.32,.15],[.3,.74,.14],[.62,.64,.22]])dome(u,v,r,13,win?SNOW:"#8fc7c0",.85)},
gul(){poly([P(.06,.06),P(.94,.06),P(.94,.94),P(.06,.94)],win?"#dfe5e2":"#8fb24d",SAND);box(.36,.36,.64,.64,0,5,SAND,"#36a6ba");if(!win)[[.2,.2],[.45,.18],[.78,.22],[.2,.5],[.82,.52],[.2,.8],[.5,.8],[.8,.8],[.32,.66],[.66,.3]].forEach(([u,v],i)=>{dot(P(u,v,3),3,"#5f8f45");dot(P(u,v,6),2.6,[REDC,"#ffd04d","#f58fb0","#fff"][i%4])})},
rasad(){shadow(.2,.2,1.8,1.8);box(.15,.15,1.85,1.85,0,6,SAND);cyl(1,1,.72,6,40,CLAY);band(1,1,.725,12,5,TURQ);band(1,1,.725,32,6,LAP);for(const u of[.72,1.02,1.3]){const p=P(u,1.5+(u==1.02?.1:0),13);g.fillStyle="#64394a";g.fillRect(p[0]-3,p[1]-14,6,14)}arch(0,1.15,.3,1.7,0,0,TURQ);dome(1,1,.62,40,LAP,.75);poly([P(.8,1.3,46),P(.95,1.3,46),P(1,1,72),P(.9,1,72)],"#14302f");line(P(.9,1.2,56),P(.35,1.2,72),"#f3c74d",4)},
minora(){shadow(.25,.25,.75,.75,.6);box(.2,.2,.8,.8,0,6,"#b9c0ba");cyl(.5,.5,.24,6,50,CLAY);band(.5,.5,.245,22,5,TURQ);arch(0,.5,.16,.72,4,14,"#5c3a3a");cyl(.5,.5,.32,50,54,WOODC);for(const[u,v]of[[.25,.6],[.6,.75],[.75,.4]])line(P(u,v,54),P(u,v,66),"#6d4326",2);dome(.5,.5,.33,66,REDC,.7)},
qorgon(){shadow(.1,.1,1.9,1.9);box(.15,.15,1.85,1.85,0,27,"#cfa274",0);poly([P(.4,.4,27),P(1.6,.4,27),P(1.6,1.6,27),P(.4,1.6,27)],"#a87c56");for(let u=.25;u<1.85;u+=.26){box(u,1.75,u+.13,1.85,27,32,"#cfa274");box(1.75,u,1.85,u+.13,27,32,"#cfa274")}arch(0,1,.4,1.85,0,20,"#4c3030");for(const[u,v]of[[.2,.2],[1.8,.2],[.2,1.8],[1.8,1.8]]){cyl(u,v,.22,0,38,"#dcb180");band(u,v,.225,30,4,REDC)}const p=P(1,1,27);line(p,[p[0],p[1]-32],WOODC,2);poly([[p[0],p[1]-32],[p[0]+18,p[1]-27],[p[0],p[1]-20]],REDC)}};
const SP={};
function sprite(k,q=0,sea=0){const w=sea==3,id=k+q+w;if(SP[id])return SP[id];const s=B[k].s,c=document.createElement("canvas");c.width=(s*64+40)*K;c.height=(s*32+HD+8)*K;g=c.getContext("2d");g.scale(K,K);S=s;win=w;g.lineCap="round";ART[k](q);win=false;return SP[id]=c}
function treeSp(q,sea){const id="T"+q+sea;if(SP[id])return SP[id];const c=document.createElement("canvas");c.width=104*K;c.height=(HD+40)*K;g=c.getContext("2d");g.scale(K,K);S=1;win=sea==3;const cs=[["#7fae4c","#5f9a4a","#6f9a3f"],["#5f8f45","#4c8a4a","#7a9440"],["#d99434","#c4602f","#b99a38"],["","#4f7f63",""]][sea];
 if(q==1){const[x,y]=P(.5,.5);g.fillStyle="#3a233830";g.beginPath();g.ellipse(x+6,y,10,4,0,0,7);g.fill();line([x,y],[x,y-10],"#7a4f31",3);const c=cs[1];const gr=g.createLinearGradient(x-7,0,x+7,0);gr.addColorStop(0,lt(c,.25));gr.addColorStop(1,dk(c,.35));g.fillStyle=gr;g.beginPath();g.moveTo(x-6,y-7);g.bezierCurveTo(x-10,y-25,x-3,y-40,x,y-46);g.bezierCurveTo(x+3,y-40,x+10,y-25,x+6,y-7);g.fill();if(win){g.fillStyle=SNOW;g.beginPath();g.ellipse(x-1,y-38,3,7,0,0,7);g.fill()}}
 else if(q==3){const[x,y]=P(.5,.5);dot([x,y-2],3,"#8d5c36");dot([x,y-3.5],2.4,"#eac794")}
 else tree(.5,.5,q?1.1:.95,cs[q]);win=false;return SP[id]=c}
function rockSp(q,ore,sea){const id="R"+q+ore+(sea==3);if(SP[id])return SP[id];const c=document.createElement("canvas");c.width=104*K;c.height=(HD+40)*K;g=c.getContext("2d");g.scale(K,K);S=1;win=sea==3;const col=ore?"#a5654e":"#a3aca6",H=[38,28,48][q];
 const a=P(0,.95),b=P(.95,1),d=P(1,.05),e=P(.1,.1),t=P(.42,.42,H),t2=P(.75,.5,H*.6);
 poly([a,b,t2,t],col);poly([b,d,t2],dk(col,.35));poly([t2,d,e,t],dk(col,.2));poly([a,t,e],lt(col,.35));poly([a,P(.5,1,H*.28),t],lt(col,.18));if(win)poly([t,P(.2,.6,H*.55),P(.45,.75,H*.6),t2],SNOW);if(ore)for(const[u,h]of[[.3,8],[.6,12],[.5,20]])dot(P(u,.9,h),2.3,"#ef9a5c");win=false;return SP[id]=c}
