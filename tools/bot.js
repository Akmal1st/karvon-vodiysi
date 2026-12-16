/* Balans boti: o'yinni brauzersiz o'ynaydi va statistikani chiqaradi.
   Ishlatish: node tools/bot.js [xaritalar soni=20] [yillar=8] [--peace] [--json] [--verbose]
   src/data.js va src/sim.js ni o'zgartirmasdan yuklaydi, faqat ui.js dagi bir nechta tugma amallarini takrorlaydi. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const SRC = path.join(__dirname, "..", "src");
const read = f => fs.readFileSync(path.join(SRC, f), "utf8");

/* ui.js dan narx va xavf formulalarini olamiz, ular bot savdosida kerak */
const ui = read("ui.js");
const priceLine = ui.match(/const price=[^\n]*?risk=c=>[^;]*;/);
if (!priceLine) throw new Error("ui.js: price/risk topilmadi");

const BOT = String.raw`
let time=0;/* ui.js dagi animatsiya vaqti, build() uni ishlatadi */
const LOG={},NOEXT=globalThis.NOEXT;
function note(t){const k=t[0];LOG[k]=(LOG[k]||0)+1}
function sfx(){}
/* ---------- ui.js dagi amallar (A.*) nusxasi ---------- */
const act={
 ext(b){if(G.res.tanga>=25){G.res.tanga-=25;b.fire=0;b.wf=0;return true}},
 up(b){const c={brick:15,wood:10};if(G.tech.uy2&&!b.l&&has(c)){pay(c);b.l=1;recalc();return true}},
 hire(f){const c={arms:1,tanga:40};if(has(c)&&G.guards.length<cnt("qorgon")*5){pay(c);G.guards.push({x:f.x+1,y:f.y+2.2,hp:60});return true}},
 deal(v){const o=G.offers[v];if(o&&has(o.give)){INC.offers+=(o.get.tanga||0)-(o.give.tanga||0);pay(o.give);gain(o.get);G.offers.splice(v,1);return true}},
 send(v){const c=CITY[v];if(!has(c.g)||G.exp.some(e=>e.c==v))return;pay(c.g);G.sent++;G.exp.push({c:+v,end:G.t+c.d,m:Math.round(c.m*(G.tech.yol?1.2:1)*G.cm[v]),lost:Math.random()<risk(c)});G.cm[v]*=.8;return true},
 sell(k){if(G.res[k]>=5){INC.market+=price(k,0);G.res.tanga+=price(k,0);G.res[k]-=5;G.pr[k]*=.965;return true}},
 buy(k){const p=price(k,1);if(G.res.tanga>=p&&G.res[k]<=cap()-5){G.res.tanga-=p;G.res[k]+=5;G.pr[k]*=1.035;return true}},
 tech(k){if(!G.tech[k]&&G.sci>=TECH[k].c){G.sci-=TECH[k].c;G.tech[k]=1;recalc();return true}},
 claim(){const q=Q[G.q];if(!q)return;const[a,b]=q[1]();if(a>=b){INC.quest+=q[2].tanga||0;for(const[k,v]of rat(q[2]))G.res[k]+=v;G.q++;return true}}};

/* ---------- joylashtirish ---------- */
const palace=()=>G.b[0];
/* yo'llar uchun to'r: bino bu kataklarga qo'yilmaydi, shunda yo'l doim kengayadi */
const LANE=(x,y)=>(y-20)%4==0||(x-13)%4==0;
const free4=(k,x,y)=>{const s=B[k].s;for(let j=0;j<s;j++)for(let i=0;i<s;i++)if(LANE(x+i,y+j))return false;return true};
function roadMap(){/* yo'l qurish mumkin bo'lgan kataklar bo'yicha ulangan yo'llardan masofa */
 const s=palace(),src=[];for(let i=0;i<N*N;i++)if(rd[i]>=0)src.push(i);
 for(const[x,y]of around(s.x,s.y,3)){const i=ix(x,y);if(!occ[i]&&(G.ov[i]&1||canPlace("road",x,y)))src.push(i)}
 const d=Array(N*N).fill(-1),par=Array(N*N).fill(-1),q=[...new Set(src)];q.forEach(i=>d[i]=G.ov[i]&1?0:1);
 for(let h=0;h<q.length;h++){const i=q[h],x=i%N,y=i/N|0;for(const[a,b]of N4){if(!ok(x+a,y+b))continue;const j=ix(x+a,y+b);if(d[j]<0&&(G.ov[j]&1?!occ[j]:canPlace("road",x+a,y+b)&&LANE(x+a,y+b))){d[j]=d[i]+(G.ov[j]&1?0:1);par[j]=i;q.push(j)}}}
 return{d,par}}
function place(k,opt={}){const D=B[k];if(!has(D.c))return false;const{d,par}=roadMap(),s=palace();let best=null;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(!canPlace(k,x,y)||!free4(k,x,y))continue;
  let rl=1e9,at=-1;for(const[i,j]of around(x,y,D.s)){const c=ix(i,j);if(occ[c]==s){rl=0;at=-1;break}if(d[c]>=0&&d[c]<rl){rl=d[c];at=c}}
  if(rl>12)continue;let sc=rl*4+Math.max(Math.abs(x-s.x-1),Math.abs(y-s.y-1));
  if(D.field){let w=0;for(let j=0;j<D.s;j++)for(let i=0;i<D.s;i++)w+=irr[ix(x+i,y+j)]?1:0;sc+=(1-w/(D.s*D.s))*30}
  if(opt.near){const e=dist(opt.near,{k,x,y});if(e>D.r)continue;sc+=e*3}
  if(!best||sc<best.sc)best={x,y,sc,rl,at}}
 if(!best)return false;
 if(G.res.tanga<(D.c.tanga||0)+best.rl)return false;
 for(let c=best.at;c>=0&&!(G.ov[c]&1);c=par[c])build("road",c%N,c/N|0);
 return build(k,best.x,best.y)}
function digAriq(n){/* daryodan saroy tomonga ariq */
 const s=palace();let cur=null,bd=1e9;
 for(let i=0;i<N*N;i++){if(G.terr[i]!=1)continue;const x=i%N,y=i/N|0;for(const[a,b]of N4){if(!ok(x+a,y+b))continue;if(canPlace("ariq",x+a,y+b)&&!occ[ix(x+a,y+b)]){const e=Math.abs(x+a-s.x)+Math.abs(y+b-s.y);if(e<bd){bd=e;cur=[x+a,y+b]}}}}
 let made=0;while(cur&&made<n){if(!build("ariq",...cur))break;made++;let nx=null,nd=1e9;for(const[a,b]of N4){const x=cur[0]+a,y=cur[1]+b;if(ok(x,y)&&canPlace("ariq",x,y)&&!N4.some(([p,q])=>ok(x+p,y+q)&&G.terr[ix(x+p,y+q)]==1)){const e=Math.abs(x-s.x)+Math.abs(y-s.y)+Math.random()*.5;if(e<nd){nd=e;nx=[x,y]}}}cur=nx}
 return made}

/* ---------- qaror ---------- */
const FOODDAY=()=>G.pop*.08,foodStock=()=>FOOD.reduce((a,k)=>a+G.res[k],0);
const TORDER=["bolta","uy2","chigir","zot","tosh","omb","sandal","ot","yoy","qilich","yol","naqsh"];
const QNEED=[["uy","uy","uy"],["wood","wood"],[],["wheat","wheat"],["novvoy"],["quduq"],["stone","brick"],["sigir"],[],["bozor"],["choy"],["minora"],["paxta","toquv"],["karvon"],[],["rasad"],["qorgon","iron","temir"],["tut","atlas"],[]];
function want(){const w=[],c=k=>cnt(k),pop=G.pop;
 /* oldingi va joriy vazifalar uchun kerakli binolar */
 const tally={};for(let q=0;q<=Math.min(G.q,QNEED.length-1);q++)for(const k of QNEED[q]){tally[k]=(tally[k]||0)+1}
 for(const[k,n]of rat(tally))if(c(k)<n)w.push(k);
 /* iqtisod */
 if(G.beds-pop<2&&G.free<3)w.unshift("uy");
 const fd=foodStock()/Math.max(.1,FOODDAY());
 const bakers=Math.ceil(pop/26),farms=c("novvoy")+c("sigir")+1;
 if(fd<40||c("novvoy")<bakers){if(c("wheat")<farms)w.unshift("wheat");else if(c("novvoy")<bakers)w.unshift("novvoy")}
 if(G.q>=8&&c("bog")<Math.floor(pop/30))w.push("bog");
 if(c("wood")<2+Math.floor(pop/30)||G.res.wood<25)w.push("wood");
 if(G.q>=7&&c("stone")<1+Math.floor(pop/50))w.push("stone");
 if(G.q>=7&&c("brick")<1+Math.floor(pop/50))w.push("brick");
 if(GOODS.some(k=>G.res[k]>cap()-15)&&c("ombor")<3)w.push("ombor");
 const H=G.b.filter(b=>b.k=="uy"&&b.on);
 if(G.q>=6&&H.some(h=>!h.cov[0]))w.push(["quduq",H.find(h=>!h.cov[0])]);
 if(G.q>=11&&H.some(h=>!h.cov[1]))w.push(["choy",H.find(h=>!h.cov[1])]);
 if(G.q>=12&&H.some(h=>!h.cov[3]))w.push(["gul",H.find(h=>!h.cov[3])]);
 if(G.q>=14&&c("sardoba")<1)w.push("sardoba");
 if(G.q>=14&&c("hammom")<1)w.push("hammom");
 if(!G.peace&&G.q>=12&&c("minora")<1+Math.floor(pop/30))w.push("minora");
 if(G.q>=13&&c("paxta")<c("toquv")*1)w.push("paxta");
 if(G.q>=16&&G.res.tanga>1500&&c("rasad")<3)w.push("rasad");
 /* yetishmayotgan xomashyo uchun ishlab chiqaruvchi */
 const SRC={wood:"wood",stone:"stone",brick:"brick"};
 for(const it of w.slice(0,3)){const k=Array.isArray(it)?it[0]:it;for(const[r,v]of rat(B[k].c))if(G.res[r]<v&&SRC[r]&&c(SRC[r])<4+Math.floor(pop/40)){w.splice(w.indexOf(it),0,SRC[r]);STATS.short[r]=(STATS.short[r]||0)+1;break}}
 return w}
function decide(){while(act.claim());
 if(!NOEXT)for(const b of G.b)if(b.fire&&b.fire>.15)act.ext(b);
 /* uy kengaytirish */if(G.tech.uy2&&G.beds-G.pop<3)for(const h of G.b)if(h.k=="uy"&&!h.l&&act.up(h))break;
 /* qurilish: kuniga 2 tagacha */
 let built=0;for(const it of want()){if(built>=2)break;const[k,near]=Array.isArray(it)?it:[it];const D=B[k];
  if(D.w&&G.free<D.w)continue;
  if(place(k,{near})){built++;STATS.built[k]=(STATS.built[k]||0)+1}}
 if(G.q==2)digAriq(12);
 /* ilm */for(const k of TORDER)if(act.tech(k))break;
 /* navkar */const f=G.b.find(b=>b.k=="qorgon");if(f)while(act.hire(f));
 /* karvon */const kv=G.b.filter(b=>b.k=="karvon"&&b.on&&b.wk).length;if(kv){for(let i=CITY.length-1;i>=0;i--)if(G.exp.length<kv*2&&CITY[i].m*G.cm[i]>rat(CITY[i].g).reduce((x,[k,n])=>x+P0[k]*n,0)*1.2&&act.send(i))STATS.sent[i]=(STATS.sent[i]||0)+1}
 G.offers.forEach((o,i)=>{const v=x=>rat(x).reduce((a,[k,n])=>a+(k=="tanga"?n:P0[k]*n),0),gk=rat(o.give)[0][0];if(v(o.get)>v(o.give)*1.05&&(gk=="tanga"?G.res.tanga>300:G.res[gk]>cap()*.5))act.deal(i)});
 /* bozor */if(G.b.some(b=>b.k=="bozor"&&b.on&&b.wk)){for(const k of GOODS)while(G.res[k]>cap()-6&&act.sell(k));
  if(foodStock()<FOODDAY()*4)for(const k of["bread","fruit"])if(act.buy(k))break;
  if(G.res.wood<5&&(season()==2||season()==3))act.buy("wood")}}

/* ---------- ishga tushirish ---------- */
const INC={tax:0,caravan:0,market:0,quest:0,offers:0,bounty:0,stolen:0,upkeep:0};
const STATS={debt:0,short:{},inc:INC,hits:0,kills:0,built:{},sent:{},qday:[],snap:[],hungry:0,cold:0,lowMood:0,raids:[],minT:1e9,broke:0};
function run(seed,peace,years){Math.random=rnd(seed*7919+1);newGame(peace,seed);lastDay=2;
 const days=years*YD;let lq=0;
 for(let d=0;d<days;d++){decide();
  const r0=G.raidN,ex=G.exp.slice(),nr=G.raiders.length;
  const tx=G.pop*[.06,.12,.2][G.tax]*(.5+G.mood/100)*(G.b.some(b=>b.k=="bozor"&&b.on&&b.wk)?1.35:1);
  let t0=G.res.tanga;for(let i=0;i<10;i++){sim(.1);for(const f of fx)if(f.r=="tanga"){if(f.n<0){INC.stolen-=f.n;STATS.hits++}else{INC.bounty+=f.n;STATS.kills++}}fx.length=0;U.length=0}
  INC.tax+=tx;INC.upkeep+=upkeep();if(G.why.debt)STATS.debt++;for(const e of ex)if(!G.exp.includes(e))INC.caravan+=e.lost?Math.round(e.m*.25):e.m;
  if(G.q!=lq){for(let q=lq;q<G.q;q++)STATS.qday[q]=Math.floor(G.t);lq=G.q}
  const fd=foodStock();if(G.why.food<0)STATS.hungry++;if(G.why.cold<0)STATS.cold++;if(G.mood<40)STATS.lowMood++;
  if(G.res.tanga<5)STATS.broke++;
  if(G.raidN>r0)STATS.raids.push({day:Math.floor(G.t),n:G.raiders.length,guards:G.guards.length,towers:cnt("minora")});
  if(d%YD==YD-1)STATS.snap.push({y:year()-1,pop:G.pop,beds:G.beds,mood:Math.round(G.mood),tanga:Math.round(G.res.tanga),q:G.q,b:G.b.length,food:Math.round(fd),wood:Math.round(G.res.wood),sci:Math.round(G.sci),tech:Object.keys(G.tech).length})}
  STATS.burnedAll=Object.entries(LOG).filter(([k])=>/yonib ketdi$/.test(k)).reduce((a,[,v])=>a+v,0);
 STATS.fires=Object.entries(LOG).filter(([k])=>/^Yong'in:/.test(k)).reduce((a,[,v])=>a+v,0);
 STATS.droughts=LOG["Qurg'oqchilik! Sardoba yonidagi dalalar omon qoladi."]||0;
 STATS.raidsLost=LOG["Navkar halok bo'ldi"]||0;
 STATS.techN=Object.keys(G.tech).length;STATS.final={pop:G.pop,q:G.q,mood:Math.round(G.mood),tanga:Math.round(G.res.tanga),res:Object.fromEntries(rat(G.res).map(([k,v])=>[k,Math.round(v)])),tech:Object.keys(G.tech),guards:G.guards.length,made:Object.fromEntries(rat(G.made).map(([k,v])=>[k,Math.round(v)]))};
 STATS.log=LOG;return STATS}
`;

function play(seed, peace, years) {
  const ctx = vm.createContext({ NOEXT: process.argv.includes("--noext"), console, localStorage: { setItem() {}, getItem() { return null } }, document: {}, performance: { now: () => 0 } });
  const code = "{\n" + read("data.js") + read("sim.js") + priceLine[0] + BOT + "\nglobalThis.__r=run(" + seed + "," + peace + "," + years + ");}";
  vm.runInContext(code, ctx, { filename: "bot-bundle.js" });
  return ctx.__r;
}

if (require.main === module) {
  const args = process.argv.slice(2), num = args.filter(a => !a.startsWith("--")).map(Number);
  const runs = num[0] || 20, years = num[1] || 8, peace = args.includes("--peace");
  const res = [];
  for (let s = 1; s <= runs; s++) res.push(play(s, peace, years));
  if (args.includes("--json")) { console.log(JSON.stringify(res)); return; }
  const med = a => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : "-" };
  const qn = 19;
  console.log(`${runs} xarita, ${years} yil, ${peace ? "tinch" : "qaroqchilar bilan"}`);
  console.log("Vazifa bajarilgan kun (mediana, nechta xaritada bajarildi):");
  for (let q = 0; q < qn; q++) { const d = res.map(r => r.qday[q]); console.log(`  ${String(q + 1).padStart(2)} kun ${String(med(d)).padStart(4)}  ${d.filter(x => x != null).length}/${runs}`) }
  console.log("Yil oxirida (mediana): yil, aholi, kayfiyat, tanga, vazifa, ovqat, o'tin, ilm");
  for (let y = 0; y < years; y++) { const s = res.map(r => r.snap[y]).filter(Boolean); const m = k => med(s.map(x => x[k])); console.log(`  ${y + 1}: ${m("pop")} ${m("mood")} ${m("tanga")} ${m("q")} ${m("food")} ${m("wood")} ${m("sci")}`) }
  const m = k => med(res.map(r => r[k]));
  console.log(`Xarajat to'lanmagan kunlar ${m("debt")}, och kunlar ${m("hungry")}, sovuq kunlar ${m("cold")}, kayfiyat<40 kunlar ${m("lowMood")}, tangasiz kunlar ${m("broke")}`);
  console.log("Tanga manbalari (mediana, jami): " + Object.keys(res[0].inc).map(k => k + " " + Math.round(med(res.map(r => r.inc[k])))).join(", "));
  console.log("Xomashyo yetishmagan kunlar (mediana): " + ["wood","stone","brick"].map(k => k + " " + med(res.map(r => r.short[k] || 0))).join(", "));
  console.log(`Qaroqchi: o'ldirilgan ${m("kills")}, nishonga yetgan ${m("hits")}; kashfiyotlar ${m("techN")}/12`);
  console.log(`Yong'inlar ${m("fires")}, yonib ketgan binolar ${m("burnedAll")}, qurg'oqchilik ${m("droughts")}, halok navkar ${m("raidsLost")}, hujumlar ${med(res.map(r => r.raids.length))}`);
  if (args.includes("--verbose")) for (const r of res) console.log(JSON.stringify({ q: r.final.q, pop: r.final.pop, built: r.built, sent: r.sent, final: r.final.res, made: r.final.made, tech: r.final.tech }));
}
module.exports = { play };
