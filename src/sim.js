/* ---------- world ---------- */
const N=32,ix=(x,y)=>y*N+x,ok=(x,y)=>x>=0&&y>=0&&x<N&&y<N,SD=24,YD=96;
let G=null,occ=[],rd=[],wet=[],irr=[],U=[],fx=[],terrDirty=true,speed=1,lastDay=-1;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const season=()=>Math.floor(G.t/SD)%4,year=()=>1+Math.floor(G.t/YD);
const rat=o=>Object.entries(o);
function newGame(peace,seed=Math.random()*1e9|0){const r=rnd(seed),T0=Array(N*N).fill(0),tr=Array(N*N).fill(0),ph=r()*6;
 const ry=x=>Math.round(9+2.6*Math.sin(x/4.6+ph)+1.1*Math.sin(x/2.1+ph));
 for(let x=0;x<N;x++){const a=ry(x),b=ry(Math.max(0,x-1));for(let y=Math.min(a,b);y<=Math.max(a,b)+1;y++)T0[ix(x,y)]=1}
 const blob=(cx,cy,n,v)=>{for(let i=0;i<n;i++){const x=Math.round(cx+(r()+r()-1)*3.2),y=Math.round(cy+(r()+r()-1)*3.2);if(ok(x,y)&&T0[ix(x,y)]==0)T0[ix(x,y)]=v}};
 blob(4,24,26,2);blob(27,19,14,2);blob(6,3,18,2);blob(26,27,14,3);blob(24,2,10,3);
 for(let c=0;c<15;c++){const cx=r()*N,cy=r()*N;for(let i=0;i<17;i++){const x=Math.round(cx+(r()+r()-1)*4),y=Math.round(cy+(r()+r()-1)*4);if(ok(x,y)&&!T0[ix(x,y)]&&(Math.abs(x-15)>3||Math.abs(y-19)>3))tr[ix(x,y)]=1}}
 for(const[x,y]of[[8,18],[9,19],[8,20],[9,21],[10,20],[7,19],[8,22],[10,22],[7,21]])if(!T0[ix(x,y)])tr[ix(x,y)]=1;
 for(let y=16;y<24;y++)for(let x=11;x<22;x++){T0[ix(x,y)]=0;tr[ix(x,y)]=0}
 G={v:1,seed,peace,t:2,res:{tanga:260,wood:80,stone:45,brick:20,bread:60,milk:0,fruit:20,wheat:15,hide:0,cotton:0,cloth:0,cocoon:0,atlas:0,iron:0,arms:0},pop:7,mood:60,tax:1,sci:0,tech:{},q:0,terr:T0,ov:Array(N*N).fill(0),tree:tr,b:[],id:1,pr:Object.fromEntries(GOODS.map(k=>[k,1])),made:{},sent:0,exp:[],offers:[],offEnd:0,guards:[],raiders:[],raidAt:100,raidN:0,cm:CITY.map(()=>1),warned:0,drought:0,storm:0,grow:0,fed:1,why:{}};
 const put=(k,x,y)=>G.b.push({id:G.id++,k,x,y,pg:0,q:(x*7+y*3)%4});
 put("saroy",14,17);put("uy",12,18);put("uy",18,21);put("wood",11,21);
 for(let x=11;x<20;x++)G.ov[ix(x,20)]|=1;for(const y of[18,19])G.ov[ix(13,y)]|=1;
 U=[];fx=[];recalc()}
/* binolar xarajati: shahar kattalashgani sari boshqaruv qimmatlashadi */
const upkeep=()=>(G.b.reduce((a,b)=>a+(b.on&&!b.off?(B[b.k].u??.06*(B[b.k].w||0)):0),0)+G.guards.length*.5)*(1+G.pop/100);
const cap=()=>120+100*G.b.filter(b=>b.k=="ombor"&&b.on).length+(G.tech.omb?150:0);
function cells(b){const s=B[b.k].s,a=[];for(let y=0;y<s;y++)for(let x=0;x<s;x++)a.push([b.x+x,b.y+y]);return a}
function around(x,y,s){const a=[];for(let i=0;i<s;i++)a.push([x+i,y-1],[x+i,y+s],[x-1,y+i],[x+s,y+i]);return a.filter(p=>ok(...p))}
const N4=[[1,0],[-1,0],[0,1],[0,-1]];
function flood(src,pass){const d=Array(N*N).fill(-1),q=[...src];q.forEach(i=>d[i]=0);for(let h=0;h<q.length;h++){const i=q[h],x=i%N,y=i/N|0;for(const[a,b]of N4)if(ok(x+a,y+b)){const j=ix(x+a,y+b);if(d[j]<0&&pass(j)){d[j]=d[i]+1;q.push(j)}}}return d}
const dist=(a,b)=>Math.max(Math.abs(a.x+B[a.k].s/2-b.x-B[b.k].s/2),Math.abs(a.y+B[a.k].s/2-b.y-B[b.k].s/2));
function nearOK(k,x,y){const D=B[k];if(!D.near)return true;const r=D.near=="wet"?1:D.r;for(let j=y-r;j<y+D.s+r;j++)for(let i=x-r;i<x+D.s+r;i++)if(ok(i,j)){const c=ix(i,j),t=G.terr[c];if(D.near=="tree"?G.tree[c]>0:D.near=="rock"?t==2:D.near=="ore"?t==3:D.near=="water"?t==1:t==1||wet[c])return true}return false}
function recalc(){occ=Array(N*N).fill(null);for(const b of G.b)for(const[x,y]of cells(b))occ[ix(x,y)]=b;
 const s=G.b[0];rd=flood(around(s.x,s.y,3).map(p=>ix(...p)).filter(i=>G.ov[i]&1),i=>G.ov[i]&1);
 const riv=[];G.terr.forEach((t,i)=>t==1&&riv.push(i));const w=flood(riv,i=>G.ov[i]&2);wet=w.map((d,i)=>d>=0&&G.terr[i]!=1);
 irr=Array(N*N).fill(false);const r=G.tech.chigir?3:2;w.forEach((d,i)=>{if(d<0)return;const x=i%N,y=i/N|0;for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++)if(ok(x+k,y+j))irr[ix(x+k,y+j)]=true});
 const cov=(h,k)=>G.b.some(b=>b.k==k&&b.on&&(b.wr??1)>.4&&dist(h,b)<=B[k].r);
 for(const b of G.b){const S0=B[b.k].s;b.on=b.k=="saroy"||around(b.x,b.y,S0).some(([x,y])=>rd[ix(x,y)]>=0||occ[ix(x,y)]==s);b.ir=cells(b).filter(([x,y])=>irr[ix(x,y)]).length/(S0*S0);b.near=nearOK(b.k,b.x,b.y)}
 for(const b of G.b){if(b.k=="uy")b.cov=["quduq","choy","hammom","gul"].map(k=>cov(b,k));if(B[b.k].field)b.sar=G.b.some(c=>c.k=="sardoba"&&c.on&&dist(b,c)<=6)}
 jobs();terrDirty=true}
function jobs(){let f=G.pop;const o=G.b.filter(b=>B[b.k].w).sort((a,b)=>(b.pri|0)-(a.pri|0)||((ORDER.indexOf(a.k)+99)%99)-((ORDER.indexOf(b.k)+99)%99)||a.id-b.id);let need=0;for(const b of o){const w=b.on&&!b.off?B[b.k].w:0;need+=w;const n=Math.min(w,f);b.wk=n;b.wr=n/B[b.k].w;f-=n}G.free=f;G.need=need;G.beds=G.b.reduce((a,b)=>a+(b.k=="uy"?(b.l?8:4):0),4)}
const has=c=>rat(c).every(([k,v])=>G.res[k]>=v);
function pay(c){for(const[k,v]of rat(c))G.res[k]-=v}
function gain(c,m=1){for(const[k,v]of rat(c)){G.res[k]+=v*m;if(k!="tanga"){G.made[k]=(G.made[k]||0)+v*m;G.res[k]=Math.min(G.res[k],cap())}}}
const rate=b=>{const t=G.tech,k=b.k;let m=b.wr*(.65+G.mood/170);if(k=="wood"&&t.bolta)m*=1.4;if((k=="stone"||k=="brick"||k=="iron")&&t.tosh)m*=1.35;if(k=="atlas"&&t.naqsh)m*=1.5;if(G.storm>0)m*=.5;if(b.fire)m=0;
 if(B[k].field){if(season()==3)return 0;m*=.35+.65*b.ir;if(G.drought>0&&!b.sar)m*=.3}return m};
function status(b){const D=B[b.k];if(b.fire)return["Yonmoqda!","Горит!"];if(b.off)return["To'xtatilgan","Остановлено"];if(b.k=="uy")return b.on?["Yashashmoqda","Заселён"]:["Yo'lga ulanmagan","Нет дороги"];if(!b.on&&D.w)return["Saroyga yo'l yo'q","Нет дороги к дворцу"];if(D.near&&!b.near)return["Atrofda xomashyo yo'q","Рядом нет сырья"];if(D.w&&!b.wk)return["Ishchi yetishmaydi","Не хватает рабочих"];if(D.field&&season()==3)return["Qishki tin","Зимний отдых"];if(D.in&&!b.run&&!has(D.in))return["Xomashyo kutmoqda","Ждёт сырьё"];if(D.out&&!b.run&&rat(D.out).every(([k])=>G.res[k]>=cap()))return["Ombor to'la","Склад полон"];if(D.field&&b.ir<.5)return["Suv kam, sekin o'sadi","Мало воды, растёт медленно"];return["Ishlamoqda","Работает"]}
const BADS=["Yonmoqda!","Saroyga yo'l yo'q","Atrofda xomashyo yo'q","Ishchi yetishmaydi","Xomashyo kutmoqda","Yo'lga ulanmagan"];
function work(b,d){const D=B[b.k];if(!D.p||!b.on||b.off||!b.wk)return;if(D.near&&!b.near)return;
 if(!b.run){if(rat(D.out).every(([k])=>G.res[k]>=cap()))return;if(D.in){if(!has(D.in))return;pay(D.in)}b.run=1}
 b.pg+=d*rate(b)/D.p;if(b.pg>=1){b.pg=0;b.run=0;gain(D.out);if(b.k=="sigir"&&G.tech.zot)gain({milk:3});const k=rat(D.out)[0];fx.push({x:b.x+D.s/2,y:b.y+D.s/2,r:k[0],n:k[1],a:0});
  if(b.k=="wood"){let best,bd=99;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++)if(ok(b.x+i,b.y+j)&&G.tree[ix(b.x+i,b.y+j)]==1){const e=Math.abs(i)+Math.abs(j);if(e<bd){bd=e;best=ix(b.x+i,b.y+j)}}if(best!=null&&Math.random()<.4)G.tree[best]=-50;b.near=best!=null}}}
function ignite(b){if(!b||b.fire||b.k=="saroy"||B[b.k].field||b.k=="quduq"||b.k=="gul")return;b.fire=.01;note(["Yong'in: "+B[b.k].n[0],"Пожар: "+B[b.k].n[1]],1,b);sfx(150,.3)}
function destroy(b){G.b=G.b.filter(c=>c!=b);if(b.k=="qorgon")G.guards.length=Math.min(G.guards.length,cnt("qorgon")*5);recalc()}
/* paths */
const pass=i=>!occ[i]&&(G.ov[i]&1||(G.terr[i]==0));
function route(sx,sy,b){const d=flood(around(b.x,b.y,B[b.k].s).map(p=>ix(...p)).filter(pass),pass);let i=ix(sx,sy);if(d[i]<0)return null;const p=[[sx,sy]];while(d[i]>0){const x=i%N,y=i/N|0;for(const[a,c]of N4)if(ok(x+a,y+c)&&d[ix(x+a,y+c)]==d[i]-1){i=ix(x+a,y+c);p.push([x+a,y+c]);break}}return p}
function edgeRoute(b){for(let n=0;n<60;n++){const e=Math.random()*N|0,[x,y]=[[e,N-1],[0,e],[N-1,e]][Math.random()*3|0];if(!pass(ix(x,y)))continue;const p=route(x,y,b);if(p)return p}return null}
function step(u,m){let p=u.path;while(m>0&&u.i<p.length-1){const[a,b]=p[u.i+1],dx=a-u.x,dy=b-u.y,d=Math.hypot(dx,dy);if(dx-dy)u.f=dx-dy>0?1:-1;if(d<=m){u.x=a;u.y=b;u.i++;m-=d}else{u.x+=dx/d*m;u.y+=dy/d*m;m=0}}return u.i>=p.length-1}
function walkers(dt){if(U.length<34&&Math.random()<dt*2){const c=G.b.filter(b=>b.on&&b.k!="saroy"&&(b.wk||b.k=="uy"));const b=c[Math.random()*c.length|0];if(b){let s=around(b.x,b.y,B[b.k].s).map(p=>ix(...p)).filter(i=>rd[i]>=0).sort((a,b)=>rd[a]-rd[b])[0];if(s!=null){const p=[[s%N,s/N|0]];let i=s;while(rd[i]>0){const x=i%N,y=i/N|0,n=N4.map(([a,c])=>ok(x+a,y+c)?ix(x+a,y+c):-1).find(j=>j>=0&&rd[j]==rd[i]-1);if(n==null)break;i=n;p.push([i%N,i/N|0])}if(p.length>1)U.push({x:p[0][0],y:p[0][1],i:0,f:1,path:p.concat([...p].reverse().slice(1)),c:["#c22f49","#23609c","#e59a2c","#1f8f86","#7d4a8c"][Math.random()*5|0],r:B[b.k].out?rat(B[b.k].out)[0][0]:0})}}}
 U=U.filter(u=>!step(u,dt*1.5))}
function day(){const s=season(),r=G.res,pop=G.pop;
 /* food */let need=pop*.08;const av=FOOD.filter(k=>r[k]>.01);let left=need;for(let n=0;n<3&&left>.001;n++){const a=FOOD.filter(k=>r[k]>0);if(!a.length)break;const q=left/a.length;for(const k of a){const e=Math.min(q,r[k]);r[k]-=e;left-=e}}
 const hungry=left>need*.3;let cold=false;if(s==3){const w=pop*(G.tech.sandal?.02:.04);cold=r.wood<w;r.wood=Math.max(0,r.wood-w)}
 const c=Math.min(r.cloth,pop*.008);const dressed=c>0&&c>=pop*.007;r.cloth-=c;
 const H=G.b.filter(b=>b.k=="uy"),f=i=>H.length?H.filter(h=>h.cov&&h.cov[i]).length/H.length:0;
 const w=G.why={base:45,food:hungry?-35:[0,4,12,20][av.length],water:Math.round(f(0)*10),tea:Math.round(f(1)*13),bath:Math.round(f(2)*9),flower:Math.round(f(3)*6),cloth:dressed?8:0,tax:[10,0,-14][G.tax],cold:cold?-20:0,raid:G.raiders.length?-8:0};
 const tgt=Math.max(0,Math.min(100,rat(w).reduce((a,[,v])=>a+v,0)));G.mood+=(tgt-G.mood)*.12;
 if(hungry&&lastWarn("h"))note(["Oziq-ovqat tugadi! Odamlar och.","Еда закончилась! Люди голодают."],1);
 if(cold&&lastWarn("c"))note(["O'tin yo'q, uylar sovuq!","Нет дров, в домах холодно!"],1);
 r.tanga+=pop*[.06,.12,.2][G.tax]*(.5+G.mood/100)*(G.b.some(b=>b.k=="bozor"&&b.on&&b.wk)?1.35:1);
 const up=upkeep();const paid=r.tanga>=up;r.tanga=Math.max(0,r.tanga-up);if(!paid){w.debt=-15;G.mood+=-15*.12;if(lastWarn("d"))note(["Xazina bo'sh: binolar xarajatini to'lay olmayapmiz!","Казна пуста: нечем платить за содержание зданий!"],1)}
 for(let i=0;i<CITY.length;i++)G.cm[i]+=(1-G.cm[i])*.03;
 jobs();if(pop>G.beds)G.pop--;else if(G.mood>42&&!hungry&&pop<G.beds){G.grow+=.2+G.mood/260;if(G.grow>=1){G.grow=0;G.pop++}}else if(G.mood<28&&pop>4&&Math.random()<.4)G.pop--;
 for(const b of G.b)if(b.k=="rasad"&&b.on&&!b.off)G.sci+=.8*b.wr*(.6+G.mood/150);
 for(const k of GOODS){G.pr[k]+=(1-G.pr[k])*.05+(Math.random()-.5)*.03}
 for(let i=0;i<N*N;i++)if(G.tree[i]<0&&!occ[i]&&!G.ov[i]){if(++G.tree[i]==0)G.tree[i]=1}
 for(const b of G.b)if(b.k=="wood"&&!b.near)b.near=nearOK(b.k,b.x,b.y);
 /* disasters */const dd=Math.floor(G.t);if(G.drought>0&&--G.drought<=0)note(["Qurg'oqchilik tugadi","Засуха закончилась"]);if(G.storm>0)G.storm--;
 if(dd>30){if(s==1&&!G.drought&&Math.random()<.018){G.drought=14;note(["Qurg'oqchilik! Sardoba yonidagi dalalar omon qoladi.","Засуха! Поля рядом с сардобой спасутся."],1)}
  if(s!=3&&!G.storm&&Math.random()<.007){G.storm=5;note(["Qum bo'roni: ish ikki barobar sekin","Песчаная буря: работа вдвое медленнее"],1)}
  if(Math.random()<(s==1?.035:.014)*(G.tech.ot?.5:1)){ignite(G.b[Math.random()*G.b.length|0])}}
 /* caravans */const kv=G.b.find(b=>b.k=="karvon"&&b.on&&b.wk);if(kv&&dd%SD==6)visitor(kv);if(G.offers.length&&G.t>G.offEnd)G.offers=[];
 /* raids */if(!G.peace){if(!G.warned&&G.t>G.raidAt-8){G.warned=1;note(["Qaroqchilar 8 kunda yetib keladi!","Разбойники будут через 8 дней!"],1);sfx(220,.4)}
  if(G.t>=G.raidAt){G.raidN++;const n=Math.min(16,1+G.raidN+Math.floor(G.pop/20));for(let i=0;i<n;i++)spawnRaider();G.raidAt=G.t+55+Math.random()*25;G.warned=0;note(["Qaroqchilar hujum qildi!","Нападение разбойников!"],1,G.raiders[0])}}
 recalcLight();if(dd%2==0)save()}
let ww={};const lastWarn=k=>{if(G.t-(ww[k]??-99)<10&&G.t>=(ww[k]??0))return false;ww[k]=G.t;return true};
function recalcLight(){for(const b of G.b)if(b.k=="uy")b.cov=["quduq","choy","hammom","gul"].map(k=>G.b.some(c=>c.k==k&&c.on&&(c.wr??1)>.4&&dist(b,c)<=B[k].r))}
function visitor(kv){const p=edgeRoute(kv)||[[kv.x,kv.y+2]];U.push({x:p[0][0],y:p[0][1],i:0,f:1,path:p,camel:1,hold:1});const pick=a=>a[Math.random()*a.length|0],o=[];const m=G.tech.yol?1.2:1;
 for(let i=0;i<3;i++){const a=pick(GOODS),n=pick([10,15,20]);if(i==0){const h=GOODS.slice().sort((x,y)=>G.res[y]*P0[y]-G.res[x]*P0[x])[Math.random()*3|0];o.push({give:{[h]:n},get:{tanga:Math.round(P0[h]*n*1.35*m)}})}else if(i==1)o.push({give:{tanga:Math.round(P0[a]*n*.75/m)},get:{[a]:n}});else{let b=pick(GOODS);while(b==a)b=pick(GOODS);o.push({give:{[b]:n},get:{[a]:Math.max(1,Math.round(P0[b]*n*1.2*m/P0[a]))}})}}
 G.offers=o;G.offEnd=G.t+14;note(["Karvon keldi! Takliflarni ko'ring.","Пришёл караван! Смотрите предложения."],0,0,"trade");sfx(520,.2)}
function spawnRaider(){const t=G.b.filter(b=>b.k!="saroy"||G.b.length<3);const b=t[Math.random()*t.length|0],p=edgeRoute(b);if(!p)return;const h=34+G.raidN*6;G.raiders.push({x:p[0][0]+Math.random()*.5,y:p[0][1]+Math.random()*.5,i:0,f:1,path:p,hp:h,m:h,tid:b.id,cd:0})}
function fight(d){const R0=G.raiders;for(const r of R0){if(r.gone)continue;if(r.back){if(step(r,d*2.2))r.gone=1;continue}if(r.lock>0){r.lock-=d;continue}if(step(r,d*1.7)){const b=G.b.find(b=>b.id==r.tid);const s=Math.min(G.res.tanga*.1,40+20*G.raidN);G.res.tanga-=s;fx.push({x:r.x,y:r.y,r:"tanga",n:-Math.round(s),a:0});const g=GOODS.filter(k=>G.res[k]>=5).sort((x,y)=>P0[y]-P0[x])[0];if(g)G.res[g]-=Math.min(G.res[g],15);if(b&&Math.random()<.6)ignite(b);r.path=r.path.slice().reverse();r.i=0;r.back=1}}
 const gm=G.tech.qilich?1.5:1;G.guards.forEach((q,n)=>{let t,bd=1e9;for(const r of R0)if(!r.gone){const e=Math.hypot(r.x-q.x,r.y-q.y);if(e<bd){bd=e;t=r}}
  if(!t){const f=G.b.filter(b=>b.k=="qorgon")[n/5|0];if(f){const a=f.x+.2+n%5*.4,b=f.y+2.2,e=Math.hypot(a-q.x,b-q.y);if(e>.1){q.x+=(a-q.x)/e*Math.min(e,d*2);q.y+=(b-q.y)/e*Math.min(e,d*2)}}q.hp=Math.min(60*gm,q.hp+d*4);return}
  if(bd>.7){q.x+=(t.x-q.x)/bd*d*2.5;q.y+=(t.y-q.y)/bd*d*2.5;q.f=(t.x-q.x)-(t.y-q.y)>0?1:-1}else{t.hp-=d*16*gm;t.lock=.2;q.hp-=d*8}});
 const dead=G.guards.length;G.guards=G.guards.filter(q=>q.hp>0);if(G.guards.length<dead)note(["Navkar halok bo'ldi","Воин погиб"],1);
 for(const b of G.b)if(b.k=="minora"&&b.wk&&b.on){b.cd=(b.cd||0)-d;if(b.cd<=0){const t=R0.find(r=>!r.gone&&Math.hypot(r.x-b.x,r.y-b.y)<5.5);if(t){b.cd=.45;t.hp-=11*(G.tech.yoy?1.6:1);fx.push({arrow:[b.x+.5,b.y+.5,t],a:0})}}}
 const n=R0.length;G.raiders=R0.filter(r=>{if(r.hp<=0){G.res.tanga+=12;fx.push({x:r.x,y:r.y,r:"tanga",n:12,a:0});return false}return!r.gone});if(n&&!G.raiders.length)note(["Hujum qaytarildi. Shahar tinch.","Нападение окончено. В городе спокойно."])}
function sim(d){G.t+=d;for(const b of[...G.b]){work(b,d);if(b.fire){const w=G.b.some(c=>(c.k=="quduq"||c.k=="sardoba")&&dist(b,c)<=5);b.fire+=d*(w?-.06:.1);if(w&&!b.wf){b.wf=1;b.fire=Math.max(b.fire,.5)}if(b.fire>.3&&Math.random()<d*.12){const n=G.b.filter(c=>c!=b&&!c.fire&&dist(b,c)<=1.6);if(n.length)ignite(n[Math.random()*n.length|0])}if(b.fire<=0){b.fire=0;b.wf=0;note([B[b.k].n[0]+": yong'in o'chirildi",B[b.k].n[1]+": пожар потушен"])}else if(b.fire>=1){note([B[b.k].n[0]+" yonib ketdi",B[b.k].n[1]+": сгорело"],1);destroy(b)}}}
 fight(d);for(const e of[...G.exp])if(G.t>=e.end){G.exp=G.exp.filter(x=>x!=e);const c=CITY[e.c];if(e.lost){G.res.tanga+=Math.round(e.m*.25);note([c.n[0]+": karvon talandi, faqat "+Math.round(e.m*.25)+" tanga qaytdi",c.n[1]+": караван ограблен, вернулось "+Math.round(e.m*.25)],1)}else{G.res.tanga+=e.m;note([c.n[0]+" karvoni qaytdi: +"+e.m+" tanga",c.n[1]+": караван вернулся, +"+e.m+" монет"]);sfx(660,.2)}}
 const n=Math.floor(G.t);if(n!=lastDay){lastDay=n;day();if(n%SD==0){terrDirty=true;note([["Bahor keldi","Наступила весна"],["Yoz keldi. Qurg'oqchilik va yong'indan ehtiyot bo'ling.","Лето. Берегитесь засухи и пожаров."],["Kuz keldi. Qishga o'tin va non g'amlang.","Осень. Запасите дрова и хлеб на зиму."],["Qish keldi. Dalalar dam oladi.","Зима. Поля отдыхают."]][season()])}}}
function canPlace(k,x,y){const D=B[k];if(D.brush){if(!ok(x,y))return 0;const i=ix(x,y);return!occ[i]&&!(G.ov[i]&D.brush)&&G.terr[i]<2&&!(D.brush==2&&G.terr[i]==1)}
 for(let j=0;j<D.s;j++)for(let i=0;i<D.s;i++){if(!ok(x+i,y+j))return 0;const c=ix(x+i,y+j);if(occ[c]||G.terr[c]||G.ov[c])return 0}return nearOK(k,x,y)}
function build(k,x,y){const D=B[k];if(!canPlace(k,x,y)||!has(D.c))return false;pay(D.c);if(D.brush){G.ov[ix(x,y)]|=D.brush;G.tree[ix(x,y)]=0}else{const b={id:G.id++,k,x,y,pg:0,q:(x*7+y*3)%4,born:time};G.b.push(b);for(const[i,j]of cells(b))G.tree[ix(i,j)]=0}recalc();return true}
/* save */
const KEY="karvon-vodiysi-1";const pack=()=>{const{raiders,...r}=G;return JSON.stringify({...r,raiders:[],res:Object.fromEntries(rat(G.res).map(([k,v])=>[k,+v.toFixed(2)])),b:G.b.map(({id,k,x,y,pg,q,l,off,pri,run,fire})=>({id,k,x,y,pg:+pg.toFixed(3),q,l,off,pri,run,fire})),guards:G.guards.map(q=>({x:+q.x.toFixed(1),y:+q.y.toFixed(1),hp:q.hp}))})};
function save(){try{localStorage.setItem(KEY,pack());return true}catch{return false}}
function load(s){try{const d=JSON.parse(s);if(!d||d.v!=1||d.terr.length!=N*N||!Array.isArray(d.b)||d.b[0].k!="saroy"||d.b.some(b=>!B[b.k]||B[b.k].brush))return false;if(!Array.isArray(d.cm))d.cm=CITY.map(()=>1);G=d;U=[];fx=[];lastDay=Math.floor(G.t);ww={};recalc();return true}catch{return false}}
