/* ---------- land: smooth ground, river, roads, light ---------- */
const iso=(x,y)=>[(x-y)*32,(x+y)*16];
const M=4,MN=N*M,TZ=1.5,mkLand=()=>{const c=document.createElement("canvas");c.width=(N*64+8)*TZ;c.height=(N*32+72)*TZ;const x=c.getContext("2d");x.setTransform(TZ,0,0,TZ,(N*32+4)*TZ,6*TZ);return[c,x]};
const[ter,txB]=mkLand(),[ove,txO]=mkLand();let baseKey="",WF=null;
/* a soft field over the grid, from a 0..1 value per cell */
function field(f){const o=new Float32Array((MN+1)*(MN+1)),c=new Float32Array(N*N);for(let i=0;i<N*N;i++)c[i]=f(i);const cl=v=>v<0?0:v>=N?N-1:v;for(let y=0;y<=MN;y++)for(let x=0;x<=MN;x++){const u=x/M-.5,v=y/M-.5,a=Math.round(u),b=Math.round(v);let s=0,w=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const dx=a+i-u,dy=b+j-v,k=Math.max(0,1-(dx*dx+dy*dy)/2);s+=k*k*c[cl(b+j)*N+cl(a+i)];w+=k*k}o[y*(MN+1)+x]=s/w}return o}
const hsh=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vn(x,y){const a=Math.floor(x),b=Math.floor(y),s=t=>t*t*(3-2*t),u=s(x-a),v=s(y-b),m=(p,q,t)=>p+(q-p)*t;return m(m(hsh(a,b),hsh(a+1,b),u),m(hsh(a,b+1),hsh(a+1,b+1),u),v)}
const noise=(z,k)=>{const o=new Float32Array((MN+1)*(MN+1));for(let y=0;y<=MN;y++)for(let x=0;x<=MN;x++)o[y*(MN+1)+x]=vn(x/M/z+k,y/M/z+k)*.7+vn(x/M/z*2.3+k,y/M/z*2.3)*.3;return o};
/* fills where field >= t (marching squares) */
function contour(c,f,t,col){const W1=MN+1,pt=(x,y)=>[(x-y)*32/M,(x+y)*16/M];c.beginPath();const add=p=>{p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()};
 for(let y=0;y<MN;y++){let run=-1;for(let x=0;x<=MN;x++){const i=y*W1+x,v=x<MN?[f[i],f[i+1],f[i+W1+1],f[i+W1]]:null,full=v&&v.every(q=>q>=t);if(full){if(run<0)run=x;continue}if(run>=0){add([pt(run,y),pt(x,y),pt(x,y+1),pt(run,y+1)]);run=-1}if(!v||v.every(q=>q<t))continue;const P4=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],o=[];for(let k=0;k<4;k++){const n=(k+1)%4,a=v[k],b=v[n];if(a>=t)o.push(pt(...P4[k]));if(a>=t!=b>=t){const m=(t-a)/(b-a);o.push(pt(P4[k][0]+(P4[n][0]-P4[k][0])*m,P4[k][1]+(P4[n][1]-P4[k][1])*m))}}if(o.length>2)add(o)}}
 c.fillStyle=col;c.fill();if(col.length==7){c.strokeStyle=col;c.lineWidth=.6;c.stroke()}}
/* yer fakturalari: takrorlanuvchi (choki ko'rinmas) noise bilan chizilgan o't, qum, suv; tekis rang o'rniga */
const PT={};
function pvn(x,y,P){const a=Math.floor(x),b=Math.floor(y),s=t=>t*t*(3-2*t),u=s(x-a),v=s(y-b),m=(p,q,t)=>p+(q-p)*t,h=(i,j)=>hsh(((i%P)+P)%P,((j%P)+P)%P);return m(m(h(a,b),h(a+1,b),u),m(h(a,b+1),h(a+1,b+1),u),v)}
function pat(kind,col){const id=kind+col;if(PT[id])return PT[id];const Z=192,c=document.createElement("canvas");c.width=c.height=Z;const x=c.getContext("2d"),im=x.createImageData(Z,Z),d=im.data,[R,G0,B0]=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
 for(let y=0;y<Z;y++)for(let X=0;X<Z;X++){const u=X/Z,v=y/Z,big=pvn(u*4,v*4,4)*.6+pvn(u*8,v*8,8)*.4,mid=pvn(u*24,v*24,24),fine=hsh(X,y),i=(y*Z+X)*4;let k,g=1,b=1;
  if(kind=="g"){k=.88+(big-.5)*.22+(mid-.5)*.14+(fine-.5)*.14;g+=(big-.5)*.08;b-=(big-.5)*.1}
  else if(kind=="s"){k=.95+(big-.5)*.1+(mid-.5)*.08+(fine-.5)*.12;if(fine>.985)k*=.78}
  else{const w=Math.sin((v*12+pvn(u*6,v*6,6)*2)*Math.PI*2)*.5+.5;k=.95+(big-.5)*.12+(w>.94?.09:0)+(fine-.5)*.03}
  d[i]=R*k;d[i+1]=G0*k*g;d[i+2]=B0*k*b;d[i+3]=255}
 x.putImageData(im,0,0);
 /* o't patlari: qisqa tik chiziqlar (izometrik ko'rinishda maysa shunday ko'rinadi) */
 if(kind=="g"){const r=rnd(7);for(let i=0;i<1400;i++){const X=r()*Z,Y=r()*Z,h=1.5+r()*3.5,l=r(),dx=(r()-.5)*1.4;x.strokeStyle=l<.5?`rgba(40,60,20,${.18+r()*.2})`:`rgba(255,250,210,${.12+r()*.15})`;x.lineWidth=.8;for(const o of[0,-Z,Z])for(const p of[0,-Z,Z]){x.beginPath();x.moveTo(X+o,Y+p);x.lineTo(X+o+dx,Y+p-h);x.stroke()}}}
 if(kind=="s"){const r=rnd(9);for(let i=0;i<220;i++){const X=r()*Z,Y=r()*Z;x.fillStyle=r()<.5?"#00000018":"#ffffff22";x.beginPath();x.ellipse(X,Y,.6+r()*1.4,.4+r()*.6,0,0,7);x.fill()}}
 return PT[id]=txB.createPattern(c,"repeat")}
function drawBase(){const s=season(),c=txB;c.clearRect(-N*32-9,-9,N*64+99,N*32+99);const a=iso(0,N),b=iso(N,N),d=iso(N,0),
 gr=["#7f9548","#929650","#a08c50","#e4eaea"][s],g1=["#8ca052","#a2a05c","#ad985a","#eef2f2"][s],g2=["#6c8540","#808646","#8c7a46","#d5dee2"][s],sand=s==3?"#d9dcd6":"#dcc595",sand2=s==3?"#c9cdc9":"#c8ab78",wt=["#4f8a86","#4a8584","#4f8080","#a9cbd4"][s],deep=["#2c5f68","#2a5c66","#2f5a60","#93bcc9"][s];
 /* cliff with strata */
 const cliff=(p,q,cs)=>cs.forEach(([y0,y1,col],k)=>{c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]+y0);const n=40;for(let i=1;i<=n;i++)c.lineTo(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n+(k?y0+Math.sin(i*1.7+k*2)*1.6:0));for(let i=n;i>=0;i--)c.lineTo(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n+(k==cs.length-1?y1+Math.sin(i*2.3)*4+hsh(i,k)*8:y1+2));c.fill()});
 cliff(a,b,[[0,8,"#a58360"],[7,20,"#b3926e"],[19,30,"#977558"],[29,44,"#7f624e"]]);cliff(d,b,[[0,8,"#7d6250"],[7,20,"#876b56"],[19,30,"#715846"],[29,44,"#5e4840"]]);
 const full=new Float32Array((MN+1)*(MN+1)).fill(1);contour(c,full,.5,pat("g",gr));
 const n1=noise(4.2,11),n2=noise(3.1,57);contour(c,n1,.6,pat("g",g1));contour(c,n1,.72,pat("g",s==3?"#f8fbfb":lt(g1,.1)));contour(c,n2,.62,pat("g",g2));
 /* yer relyefi: past-baland joylar yorug'lik va soya bilan */{const H=noise(5.5,23),W1=MN+1,sh=new Float32Array(H.length);for(let i=0;i<H.length;i++){const a=H[i],b=H[i-W1-1]??a;sh[i]=.5+(a-b)*9}
  contour(c,sh,.62,s==3?"#ffffff22":"#fff4d61c");contour(c,sh,.74,s==3?"#ffffff22":"#fff4d61c");contour(c,sh.map(v=>1-v),.62,"#2c3a2a1c");contour(c,sh.map(v=>1-v),.74,"#2c3a2a1c");
  if(s!=3){const dt=noise(2.2,91);contour(c,dt,.74,"#a38a5c30");contour(c,dt,.8,"#9a7f5236")}}
 const fo=field(i=>G.tree[i]?1:0);contour(c,fo,.34,(s==3?"#b9c9d0":"#5f8a3c")+"38");contour(c,fo,.62,(s==3?"#b9c9d0":"#4f7a38")+"34");
 const rk=field(i=>G.terr[i]>1?1:0);contour(c,rk,.16,(s==3?"#c3ced4":"#c9b48a")+"aa");contour(c,rk,.4,s==3?"#b3c0c8":"#b3a283");
 WF=field(i=>G.terr[i]==1?1:0);const w=WF.map((v,i)=>v+(n2[i]-.5)*.1);contour(c,w,.1,pat("s",sand));contour(c,w,.27,pat("s",sand2));contour(c,w,.4,s==3?"#eaf4f7":"#9cc9b8");contour(c,w,.46,pat("w",wt));contour(c,w,.6,pat("w",mix(wt,deep,.5)));contour(c,w,.72,pat("w",deep));if(s==3)contour(c,n1.map((v,i)=>w[i]>.5?v:0),.55,"#c8e4eb");
 /* scattered detail */
 const r=rnd(G.seed^77);for(let i=0;i<5200;i++){const u=r()*N,v=r()*N,q=WF[Math.round(v*M)*(MN+1)+Math.round(u*M)],k=G.terr[ix(u|0,v|0)],[x,y]=iso(u,v),z=r();if(q>.36||k>1)continue;
  if(q>.08){if(z<.45){c.fillStyle=z<.2?"#fff6dc88":"#a5875a66";c.beginPath();c.ellipse(x,y,1+z*2,.8,0,0,7);c.fill()}else if(q>.22&&z>.86&&s!=3){for(let j=-2;j<3;j++){c.strokeStyle=j%2?"#5f8f45":"#7fae4c";c.lineWidth=1.3;c.beginPath();c.moveTo(x+j*1.6,y);c.quadraticCurveTo(x+j*1.8,y-7,x+j*3,y-10-z*4);c.stroke()}c.fillStyle="#8d5c36";c.fillRect(x-1,y-15,1.8,5)}continue}
  if(s==3){if(z<.2){c.fillStyle="#c9d7de88";c.beginPath();c.ellipse(x,y,3+z*14,1.4,0,0,7);c.fill()}continue}
  if(z<.62){if(z>.08)continue;c.strokeStyle=z<.3?dk(g2,.2)+"b0":lt(g1,.35)+"c0";c.lineWidth=1;const h=2.5+z*4;c.beginPath();c.moveTo(x-1.8,y-h*.8);c.lineTo(x,y);c.lineTo(x+.5,y-h);c.moveTo(x,y);c.lineTo(x+2.4,y-h*.7);c.stroke()}
  else if(z<.67){c.fillStyle="#3b2a5230";c.beginPath();c.ellipse(x+1,y+.6,3,1.4,0,0,7);c.fill();c.fillStyle="#b7b0a0";c.beginPath();c.ellipse(x,y-.6,2.4,1.7,0,0,7);c.fill();c.fillStyle="#dcd6c6";c.beginPath();c.ellipse(x-.6,y-1.2,1.2,.8,0,0,7);c.fill()}
  else if(z<(s==0?.8:s==1?.71:.68)&&vn(u*.5,v*.5)>.5){for(let j=0;j<3;j++){const X=x+(j-1)*3.2,Y=y+(j%2)*2;c.strokeStyle="#5f8f45";c.lineWidth=.8;c.beginPath();c.moveTo(X,Y);c.lineTo(X,Y-4);c.stroke();c.fillStyle=["#dc3a4e","#ffd34f","#fff","#e98ab4"][(u*3+v|0)%4];c.beginPath();c.arc(X,Y-4.6,1.5,0,7);c.fill()}}}
 /* waterfall where the river leaves the map */
 for(let y=0;y<N;y++)if(G.terr[ix(N-1,y)]==1){const p=iso(N,y),q=iso(N,y+1),h=c.createLinearGradient(0,p[1],0,p[1]+46);h.addColorStop(0,wt);h.addColorStop(1,(s==3?"#dff0f5":"#8fd6d3")+"30");c.fillStyle=h;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.lineTo(q[0],q[1]+42);c.lineTo(p[0],p[1]+42);c.fill()}}
function drawTerr(){terrDirty=false;const s=season(),k=G.seed+"/"+s;if(k!=baseKey){baseKey=k;drawBase()}const c=txO;c.clearRect(-N*32-9,-9,N*64+99,N*32+99);const wt=["#3d8f98","#3a8a96","#3f8590","#a9cbd4"][s];
 if(s!=3){const f=field(i=>irr[i]&&G.terr[i]!=1?1:0);for(let i=0;i<f.length;i++)if(WF[i]>.08)f[i]=0;contour(c,f,.35,"#6fae3f38");contour(c,f,.6,"#5fa03c30")}
 /* worn earth round buildings */
 c.lineJoin="round";const ap=(w,col)=>{c.fillStyle=c.strokeStyle=col;c.lineWidth=w;for(const b of G.b){if(B[b.k].field)continue;const z=B[b.k].s,e=.2;c.beginPath();[[b.x+e,b.y+e],[b.x+z-e,b.y+e],[b.x+z-e,b.y+z-e],[b.x+e,b.y+z-e]].forEach((q,i)=>i?c.lineTo(...iso(...q)):c.moveTo(...iso(...q)));c.closePath();c.fill();c.stroke()}};ap(17,s==3?"#d7dcd6":"#d3ae70");ap(10,s==3?"#e6e6dc":"#e2c387");
 const link=(x,y,f,w1,col,dy=0,rv=1,cap="round")=>{const[p,q0]=iso(x+.5,y+.5),q=q0+dy;c.strokeStyle=col;c.lineWidth=w1;c.lineCap=cap;let any=0;for(const[a,b]of N4){const X=x+a,Y=y+b;if(!ok(X,Y))continue;const j=ix(X,Y);const rvr=f==2&&G.terr[j]==1&&!(G.ov[j]&2);if(rvr&&!rv)continue;if(G.ov[j]&f||rvr||f==1&&occ[j]&&!B[occ[j].k].field){any=1;const k=rvr?.62:.5,[e,h]=iso(x+.5+a*k,y+.5+b*k);c.beginPath();c.moveTo(p,q);c.lineTo(e,h+dy);c.stroke()}}if(!any){c.beginPath();c.moveTo(p-.1,q);c.lineTo(p,q);c.stroke()}};
 const all=f=>{const a=[];G.ov.forEach((v,i)=>v&f&&a.push([i%N,i/N|0,i]));return a},ca=all(2),ro=all(1),wn=s==3;
 for(const[x,y]of ca)link(x,y,2,19,wn?"#b9b9b0":"#a27a4c",0,0);for(const[x,y]of ca)link(x,y,2,16,wn?"#dfe3de":"#d9bb88",-1,0);for(const[x,y]of ca)link(x,y,2,10.5,wn?"#8f9c9f":"#7d5a3c",0,0);for(const[x,y,i]of ca)link(x,y,2,8.5,!wet[i]?"#9a7350":G.drought>0?"#86a79b":wt,1.2);
 for(const[x,y,i]of ca){const h=hsh(x,y),[p,q]=iso(x+.5,y+.5);for(let j=0;j<4;j++){const a=hsh(x*7+j,y*5),e=N4[j];if(ok(x+e[0],y+e[1])&&G.ov[ix(x+e[0],y+e[1])]&2||a<.35)continue;const[X,Y]=iso(x+.5+e[0]*.27,y+.5+e[1]*.27);c.fillStyle=h<.5?"#c9c2b0":"#b5ad9b";c.beginPath();c.ellipse(X,Y,3,2,0,0,7);c.fill();c.fillStyle="#ffffff66";c.beginPath();c.ellipse(X-.7,Y-.8,1.3,.7,0,0,7);c.fill()}}
 const rc=wn?["#a99c86","#e3e0d4","#f7f4ea"]:["#a67a48","#e0be84","#f3dcac"];const br=i=>G.terr[i]==1||G.ov[i]&2;
 for(const[x,y,i]of ro)if(br(i))link(x,y,1,21,"#1c4a5a55",8);for(const[x,y]of ro)link(x,y,1,22,rc[0],1.5);for(const[x,y]of ro)link(x,y,1,20,rc[1]);for(const[x,y,i]of ro)if(!br(i))link(x,y,1,11,rc[2],-.6);
 const bri=ro.filter(([,,i])=>br(i));for(const[x,y]of bri)link(x,y,1,20,"#6e4428",1.5,1,"square");for(const[x,y]of bri)link(x,y,1,19,"#8d5c36",0,1,"square");for(const[x,y]of bri)link(x,y,1,15,wn?"#e8e4da":"#c08a52",-.5,1,"square");
 for(const[x,y,i]of ro){if(br(i)){const h=ok(x+1,y)&&G.ov[ix(x+1,y)]&1||ok(x-1,y)&&G.ov[ix(x-1,y)]&1;c.strokeStyle="#7a4f3199";c.lineWidth=1;for(let t=.05;t<1;t+=.15){const p=h?iso(x+t,y+.28):iso(x+.28,y+t),q=h?iso(x+t,y+.72):iso(x+.72,y+t);c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()}continue}
  for(let j=0;j<7;j++){const a=hsh(x*13+j,y*7),b=hsh(x*5,y*11+j),[X,Y]=iso(x+.33+a*.34,y+.33+b*.34);c.fillStyle=j%2?"#b98f5a77":"#fff6dc99";c.beginPath();c.ellipse(X,Y,1+a*1.4,.8,0,0,7);c.fill()}}}
/* light of the day: 0 dawn, .5 evening */
let tod=.2,cycle=true;const SKY=[[0,"#ffd9b8"],[.1,"#ffffff"],[.44,"#ffffff"],[.54,"#ffc58f"],[.62,"#b98fb8"],[.7,"#8794d6"],[.88,"#808fd6"],[.95,"#b79cc4"],[1,"#ffd9b8"]];
function sky(){for(let i=1;i<SKY.length;i++)if(tod<=SKY[i][0]){const a=SKY[i-1],b=SKY[i];return mix(a[1],b[1],(tod-a[0])/(b[0]-a[0]))}return"#ffffff"}
const night=()=>Math.max(0,Math.min(1,tod<.5?0:tod<.92?(tod-.54)/.12:(1-tod)/.08));
const glow=(()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"#ffb954cc");q.addColorStop(.35,"#ff9a3c55");q.addColorStop(1,"#ff8a2c00");x.fillStyle=q;x.fillRect(0,0,64,64);return c})();
const cloud=(()=>{const c=document.createElement("canvas");c.width=256;c.height=128;const x=c.getContext("2d"),r=rnd(5);for(let i=0;i<16;i++){const a=60+r()*136,b=45+r()*38,R0=26+r()*18,q=x.createRadialGradient(a,b,0,a,b,R0);q.addColorStop(0,"#2c2f6614");q.addColorStop(1,"#2c2f6600");x.fillStyle=q;x.fillRect(0,0,256,128)}return c})();
function back(c,s){const q=c.createLinearGradient(0,0,0,H);(s==3?["#bcd3df","#e9eff0"]:["#f0cf98","#e3b377"]).forEach((k,i)=>q.addColorStop(i,k));c.fillStyle=q;c.fillRect(0,0,W,H);const z=cam.z;for(let l=0;l<9;l++){const par=.35+l*.04,y0=((l*150-cam.y*par*z*.9)%1350+1350)%1350*(H/1100)-120;c.fillStyle=s==3?["#ffffff55","#a9c3d033"][l%2]:["#fbe3b455","#c98f5a33"][l%2];c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+30;x+=30){const u=(x+cam.x*par*z)*.006+l*1.9;c.lineTo(x,y0+Math.sin(u)*26+Math.sin(u*2.3)*9)}c.lineTo(W+30,y0+150);for(let x=W;x>=0;x-=60)c.lineTo(x,y0+95+Math.sin((x+cam.x*par*z)*.005+l)*30);c.fill()}}
