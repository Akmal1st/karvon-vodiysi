let lang=0;const T=a=>Array.isArray(a)?a[lang]:a;
const $=q=>document.querySelector(q);
/* ---------- resources ---------- */
const R={
tanga:["Tanga","Монеты"],wood:["Yog'och","Дерево"],stone:["Tosh","Камень"],brick:["G'isht","Кирпич"],
bread:["Non","Хлеб"],milk:["Sut","Молоко"],fruit:["Meva","Фрукты"],wheat:["Bug'doy","Пшеница"],
hide:["Teri","Кожа"],cotton:["Paxta","Хлопок"],cloth:["Mato","Ткань"],cocoon:["Pilla","Коконы"],atlas:["Atlas","Атлас"],
iron:["Temir","Железо"],arms:["Qurol","Оружие"]};
const P0={wood:4,stone:5,brick:7,bread:4,milk:5,fruit:5,wheat:3,hide:8,cotton:6,cloth:14,cocoon:12,atlas:34,iron:11,arms:32};
const GOODS=Object.keys(P0),FOOD=["bread","milk","fruit"];
const IC={
tanga:'<circle cx="12" cy="12" r="9" fill="#e9b630"/><circle cx="12" cy="12" r="6.3" fill="#ffdf7e"/><rect x="9.6" y="9.6" width="4.8" height="4.8" fill="#b07f12"/>',
wood:'<rect x="3" y="12" width="18" height="6" rx="3" fill="#8a5a33"/><rect x="5" y="6" width="16" height="6" rx="3" fill="#a9713f"/><circle cx="7" cy="9" r="2.3" fill="#eac794"/><circle cx="5.6" cy="15" r="2.3" fill="#eac794"/>',
stone:'<path d="M3 18l3-9 7-4 7 6 1 7z" fill="#9aa7a8"/><path d="M6 9l7-4 1 7-5 2z" fill="#d3dcda"/>',
brick:'<path d="M3 8h8v5H3zM13 8h8v5h-8zM7 14.5h10v5H7z" fill="#d1774c"/><path d="M3 8h8v1.6H3zM13 8h8v1.6h-8zM7 14.5h10v1.6H7z" fill="#efa578"/>',
bread:'<circle cx="12" cy="12" r="9.2" fill="#c9813a"/><circle cx="12" cy="12" r="7.4" fill="#f0b867"/><circle cx="12" cy="12" r="3.4" fill="#d1924a"/><path d="M12 9.6v4.8M9.6 12h4.8" stroke="#8d5a24"/>',
milk:'<path d="M8 3h8v4l2 4v10H6V11l2-4z" fill="#fff"/><path d="M6 13h12v8H6z" fill="#9ed3df"/><path d="M8 3h8v3H8z" fill="#c22f49"/>',
fruit:'<circle cx="9" cy="14" r="6" fill="#f08a2c"/><circle cx="16" cy="13" r="5.4" fill="#f9ab49"/><path d="M11 8q3-6 8-4-2 5-8 4" fill="#57953f"/>',
wheat:'<path d="M12 22V7" stroke="#b98a24" stroke-width="2"/><path d="M12 2q3 3 0 6-3-3 0-6M12 11q0-4 5-5 0 5-5 5M12 11q0-4-5-5 0 5 5 5M12 16q0-4 5-5 0 5-5 5M12 16q0-4-5-5 0 5 5 5" fill="#f0c143"/>',
hide:'<path d="M5 4l4 2h6l4-2 1 5-2 3 2 6-4 1-4 3-4-3-4-1 2-6-2-3z" fill="#b0723f"/><path d="M10 9h4v6h-4z" fill="#cf945c"/>',
cotton:'<circle cx="9" cy="10" r="5" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#eef3f2"/><circle cx="12" cy="7" r="4.6" fill="#fff"/><path d="M6 14q6 6 12 0l-6 7z" fill="#7a5a33"/>',
cloth:'<rect x="4" y="5" width="16" height="14" rx="2" fill="#4c8fc4"/><path d="M4 9h16M4 13h16" stroke="#fff" stroke-width="1.6"/><rect x="4" y="15" width="16" height="4" fill="#2f6a9b"/>',
cocoon:'<ellipse cx="9" cy="13" rx="5" ry="7" fill="#f5edcf" transform="rotate(20 9 13)"/><ellipse cx="16" cy="12" rx="4.5" ry="6.5" fill="#fffbe8" transform="rotate(-14 16 12)"/>',
atlas:'<rect x="4" y="3" width="16" height="18" rx="2" fill="#c22f49"/><path d="M8 3l3 6-3 6 3 6M15 3l3 6-3 6 3 6" stroke="#ffd873" stroke-width="2.4" fill="none"/>',
iron:'<path d="M3 17l3-7h12l3 7z" fill="#6f7f8c"/><path d="M6 10h12l1 2H5z" fill="#b9c6cf"/>',
arms:'<path d="M19 3q1 9-9 13l-2-2Q15 9 19 3" fill="#cfdbe0"/><path d="M5 13l6 6M5 20l4-4" stroke="#7a4a26" stroke-width="2.6"/>',
pop:'<circle cx="12" cy="8" r="4.4" fill="#f0c49a"/><path d="M7.6 7q0-5 4.4-5t4.4 5z" fill="#14302f"/><path d="M4 22q0-9 8-9t8 9z" fill="#ffd873"/>',
mood:'<path d="M12 21Q1 13 4 7q4-5 8 0 4-5 8 0 3 6-8 14" fill="#ff8094"/>',
hammer:'<path d="M4 4h11v5H4z" fill="#ffd873"/><path d="M8 9h4v12H8z" fill="#fff"/>',
camel:'<path d="M3 13q2-6 5-2 2-6 5-1 3 1 4-3l1-3h4v2h-2l-1 6q-1 3-4 3v6h-2v-5H8v5H6v-5q-3 0-3-3" fill="#ffd873"/>',
star:'<path d="M12 2l3 6h6l-4 5 2 7-7-4-7 4 2-7-4-5h6z" fill="#ffd873"/>',
scroll:'<path d="M5 4h12v15H5z" fill="#fff"/><path d="M8 8h6M8 12h6" stroke="#0c5a60" stroke-width="1.6"/><rect x="3" y="18" width="17" height="3" rx="1.5" fill="#ffd873"/>',
town:'<path d="M2 21V12h20v9z" fill="#fff"/><path d="M6 12q0-7 6-9 6 2 6 9" fill="#ffd873"/><path d="M10 21v-5q2-3 4 0v5" fill="#0c5a60"/>',
gear:'<path d="M4 7h16M4 12h16M4 17h16" stroke="#14302f" stroke-width="2.6" stroke-linecap="round"/>',
pause:'<path d="M7 5h4v14H7zM14 5h4v14h-4z" fill="#14302f"/>',rm:'<path d="M5 5l14 14M19 5L5 19" stroke="#c22f49" stroke-width="4"/>'};
const I=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
/* ---------- buildings ---------- */
const CAT=[["Asosiy","Основа"],["Dehqonchilik","Хозяйство"],["Hunar","Ремёсла"],["Hayot","Жизнь"],["Himoya","Оборона"]];
const B={
saroy:{n:["Hokim saroyi","Дворец правителя"],d:["Shahar markazi. Barcha yo'llar shu yerga olib keladi.","Центр города. Все дороги ведут сюда."],s:3,cat:-1,c:{},w:0},
road:{n:["Yo'l","Дорога"],d:["Binolarni saroy bilan bog'laydi. Suv ustida ko'prik bo'ladi.","Связывает здания с дворцом. Над водой станет мостом."],s:1,cat:0,c:{tanga:1},brush:1},
ariq:{n:["Ariq","Арык"],d:["Daryodan suv olib keladi va 2 katakkacha yerni sug'oradi.","Ведёт воду от реки и поливает землю на 2 клетки вокруг."],s:1,cat:0,c:{tanga:2},brush:2},
uy:{n:["Hovli","Дом"],d:["4 kishiga uy. Tadqiqotdan keyin ikki qavatli bo'ladi.","Жильё на 4 человек. После исследования можно надстроить этаж."],s:1,cat:0,c:{wood:10,tanga:5},w:0},
wood:{n:["O'tinchi","Дровосек"],d:["Atrofdagi daraxtlarni kesadi, ular vaqt o'tib qayta o'sadi.","Рубит деревья рядом; со временем они вырастают снова."],s:1,cat:0,c:{tanga:20,wood:5},w:2,p:5,out:{wood:6},near:"tree",r:4},
stone:{n:["Tosh koni","Каменоломня"],d:["Qoya yonida tosh qazadi.","Добывает камень возле скал."],s:1,cat:0,c:{tanga:30,wood:15},w:3,p:6,out:{stone:5},near:"rock",r:2},
brick:{n:["Xumdon","Кирпичная печь"],d:["Daryo loyidan g'isht pishiradi.","Обжигает кирпич из речной глины."],s:1,cat:0,c:{tanga:30,wood:15,stone:10},w:2,p:6,in:{wood:1},out:{brick:3},near:"water",r:3},
ombor:{u:.2,n:["Ombor","Склад"],d:["Har bir mahsulotga +100 joy.","+100 места для каждого товара."],s:2,cat:0,c:{wood:30,stone:15,tanga:20},w:1},
wheat:{n:["Bug'doyzor","Пшеничное поле"],d:["Sug'orilgan yerda tez o'sadi. Qishda dam oladi.","Быстро растёт на политой земле. Зимой отдыхает."],s:2,cat:1,c:{tanga:15,wood:5},w:2,p:15,out:{wheat:14},field:1},
novvoy:{n:["Novvoyxona","Пекарня"],d:["Bug'doydan tandir non yopadi.","Печёт лепёшки в тандыре."],s:1,cat:1,c:{tanga:25,stone:10,wood:10},w:2,p:4,in:{wheat:2},out:{bread:8}},
sigir:{n:["Sigirxona","Коровник"],d:["Sigirlar bug'doy yeb, sut va teri beradi.","Коровы едят пшеницу и дают молоко и кожу."],s:2,cat:1,c:{tanga:50,wood:25},w:2,p:7,in:{wheat:2},out:{milk:6,hide:1}},
bog:{n:["O'rikzor","Абрикосовый сад"],d:["Meva beradi. Suvni yaxshi ko'radi.","Даёт фрукты. Любит воду."],s:2,cat:1,c:{tanga:35,wood:10},w:2,p:17,out:{fruit:14},field:1},
paxta:{n:["Paxtazor","Хлопковое поле"],d:["To'quvxona uchun paxta yetishtiradi.","Выращивает хлопок для ткацкой."],s:2,cat:1,c:{tanga:30,wood:5},w:3,p:16,out:{cotton:9},field:1},
tut:{n:["Pillaxona","Шелковичная ферма"],d:["Tut bargida ipak qurti boqadi.","Разводит шелкопряда на листьях тута."],s:2,cat:1,c:{tanga:70,wood:20,brick:10},w:3,p:14,out:{cocoon:5},field:1},
toquv:{n:["To'quvxona","Ткацкая"],d:["Paxtadan mato to'qiydi.","Ткёт ткань из хлопка."],s:1,cat:2,c:{tanga:50,wood:15,brick:10},w:3,p:6,in:{cotton:2},out:{cloth:2}},
atlas:{n:["Atlas ustaxonasi","Мастерская атласа"],d:["Pilladan eng qimmat mato — atlas to'qiydi.","Делает из коконов атлас — самый дорогой товар."],s:1,cat:2,c:{tanga:90,brick:25,stone:10},w:3,p:7,in:{cocoon:2},out:{atlas:2}},
iron:{n:["Temir koni","Железный рудник"],d:["Qizg'ish qoya yonida temir qazadi.","Добывает железо у рыжих скал."],s:1,cat:2,c:{tanga:60,wood:20,stone:15},w:3,p:8,out:{iron:2},near:"ore",r:2},
temir:{n:["Temirchi","Кузница"],d:["Temir va teridan qurol yasaydi.","Куёт оружие из железа и кожи."],s:1,cat:2,c:{tanga:60,brick:20,stone:10},w:2,p:8,in:{iron:1,hide:1},out:{arms:1}},
bozor:{u:.6,n:["Bozor","Базар"],d:["Savdoni ochadi va soliq tushumini oshiradi.","Открывает торговлю и увеличивает налоги."],s:2,cat:2,c:{tanga:40,wood:25,stone:10},w:2},
karvon:{u:1.2,n:["Karvonsaroy","Караван-сарай"],d:["Karvonlarni qabul qiladi va uzoq shaharlarga jo'natadi.","Принимает караваны и отправляет их в дальние города."],s:2,cat:2,c:{tanga:80,brick:30,wood:20},w:2},
quduq:{n:["Quduq","Колодец"],d:["5 katak atrofdagi uylarga suv beradi, yong'inni o'chiradi.","Даёт воду домам в 5 клетках, помогает тушить пожары."],s:1,cat:3,c:{tanga:15,stone:8},w:0,r:5},
sardoba:{u:.3,n:["Sardoba","Сардоба"],d:["Gumbazli suv ombori. 6 katak atrofda qurg'oqchilikdan asraydi.","Купольное водохранилище. Защищает от засухи в 6 клетках."],s:1,cat:3,c:{tanga:70,brick:25,stone:10},w:1,r:6},
choy:{u:.4,n:["Choyxona","Чайхана"],d:["6 katak atrofdagi uylarning kayfiyatini ko'taradi.","Поднимает настроение домам в 6 клетках."],s:1,cat:3,c:{tanga:50,wood:20,brick:5},w:2,r:6},
hammom:{u:.8,n:["Hammom","Баня"],d:["Sog'liq va kayfiyat. Daryo yoki ariq yonida quriladi.","Здоровье и настроение. Нужна река или арык рядом."],s:1,cat:3,c:{tanga:70,brick:20,stone:15},w:2,r:7,near:"wet"},
gul:{n:["Gulzor","Цветник"],d:["Kichik bezak, 4 katak atrofga quvonch.","Небольшое украшение, радует дома в 4 клетках."],s:1,cat:3,c:{tanga:20},w:0,r:4},
rasad:{u:1.5,n:["Rasadxona","Обсерватория"],d:["Olimlar ilm to'playdi va kashfiyotlar ochadi.","Учёные копят знания и делают открытия."],s:2,cat:3,c:{tanga:100,brick:30,stone:20},w:3},
minora:{u:.4,n:["Qorovul minorasi","Сторожевая башня"],d:["5 katakkacha qaroqchilarga o'q uzadi.","Стреляет по разбойникам на 5 клеток."],s:1,cat:4,c:{tanga:50,stone:25,wood:10},w:1,r:5},
qorgon:{u:1,n:["Qo'rg'on","Крепость"],d:["5 tagacha navkar yollash mumkin.","Здесь можно нанять до 5 воинов."],s:2,cat:4,c:{tanga:80,stone:40,brick:20},w:0}};
const ORDER=["novvoy","wheat","sigir","bog","wood","quduq","stone","brick","choy","bozor"];
const SEA=[["Bahor","Весна"],["Yoz","Лето"],["Kuz","Осень"],["Qish","Зима"]];
const TECH={
bolta:{n:["Po'lat bolta","Стальной топор"],d:["O'tinchi 40% tez ishlaydi","Дровосеки работают на 40% быстрее"],c:15},
uy2:{n:["Ikki qavatli hovli","Двухэтажный дом"],d:["Hovlini 8 kishilik qilish mumkin","Дом можно расширить до 8 жителей"],c:25},
chigir:{n:["Chig'ir","Водоподъёмное колесо"],d:["Ariq 1 katak uzoqroqni sug'oradi","Арык поливает на 1 клетку дальше"],c:30},
tosh:{n:["Yangi kon asboblari","Горные инструменты"],d:["Tosh, g'isht va temir +35%","Камень, кирпич и железо +35%"],c:35},
zot:{n:["Zotdor sigirlar","Породистые коровы"],d:["Sut 50% ko'proq","Молока на 50% больше"],c:40},
omb:{n:["Katta tokchalar","Высокие стеллажи"],d:["Har mahsulotga +150 joy","+150 места для товаров"],c:40},
sandal:{n:["Sandal isitgich","Печь-сандал"],d:["Qishda o'tin ikki barobar kam ketadi","Зимой вдвое меньше дров"],c:45},
ot:{n:["O't o'chiruvchilar","Пожарная дружина"],d:["Yong'in xavfi ikki barobar kam","Риск пожара вдвое ниже"],c:50},
yoy:{n:["Og'ir kamon","Тяжёлый лук"],d:["Minora zarbasi +60%","Урон башен +60%"],c:55},
qilich:{n:["Damashq po'lati","Дамасская сталь"],d:["Navkarlar 50% kuchli","Воины сильнее на 50%"],c:70},
yol:{n:["Karvon xaritasi","Карта караванов"],d:["Savdo foydasi +20%","Торговая прибыль +20%"],c:80},
naqsh:{n:["Atlas naqshi","Узор атласа"],d:["Atlas 50% tez to'qiladi","Атлас ткётся на 50% быстрее"],c:90}};
const CITY=[
{n:["Samarqand","Самарканд"],g:{bread:30},m:210,d:8,k:.04},
{n:["Qashg'ar","Кашгар"],g:{cloth:15},m:380,d:14,k:.12},
{n:["Bag'dod","Багдад"],g:{fruit:30,hide:10},m:430,d:18,k:.18},
{n:["Damashq","Дамаск"],g:{atlas:15},m:980,d:24,k:.25}];
const cnt=k=>G.b.filter(b=>b.k==k).length,ov=f=>G.ov.filter(v=>v&f).length;
const Q=[
[["3 ta hovli bo'lsin","Постройте дома: всего 3"],()=>[cnt("uy"),3],{wood:25}],
[["Yana bitta o'tinchi quring (jami 2)","Постройте ещё одного дровосека (всего 2)"],()=>[cnt("wood"),2],{tanga:40}],
[["Daryodan ariq torting: 10 katak","Проведите арык от реки: 10 клеток"],()=>[G.ov.filter((v,i)=>v&2&&wet[i]).length,10],{tanga:40,wood:10}],
[["2 ta bug'doyzor eking","Засейте 2 пшеничных поля"],()=>[cnt("wheat"),2],{stone:15}],
[["Novvoyxona quring","Постройте пекарню"],()=>[cnt("novvoy"),1],{bread:25}],
[["Uylarga suv: quduq quring","Дайте домам воду: постройте колодец"],()=>[cnt("quduq"),1],{tanga:50}],
[["Tosh koni va xumdon quring","Постройте каменоломню и кирпичную печь"],()=>[Math.min(1,cnt("stone"))+Math.min(1,cnt("brick")),2],{tanga:60,wood:20}],
[["Sigirxona quring","Постройте коровник"],()=>[cnt("sigir"),1],{wheat:20}],
[["Aholi soni 20 ga yetsin","Население: 20 человек"],()=>[G.pop,20],{tanga:100}],
[["Bozor oching","Откройте базар"],()=>[cnt("bozor"),1],{tanga:60}],
[["Choyxona quring, kayfiyat 65 bo'lsin","Постройте чайхану, настроение 65"],()=>[cnt("choy")?Math.round(G.mood):0,65],{brick:20}],
[["Qorovul minorasini quring","Постройте сторожевую башню"],()=>[cnt("minora"),1],{stone:25}],
[["Paxta va to'quvxona: 10 mato to'qing","Хлопок и ткацкая: сотките 10 ткани"],()=>[G.made.cloth||0,10],{tanga:120}],
[["Karvonsaroy quring","Постройте караван-сарай"],()=>[cnt("karvon"),1],{tanga:100}],
[["Birinchi karvonni jo'nating","Отправьте первый караван"],()=>[G.sent,1],{brick:25}],
[["Rasadxonada 3 ta kashfiyot qiling","Сделайте 3 открытия в обсерватории"],()=>[Object.keys(G.tech).length,3],{tanga:150}],
[["3 ta navkar yollang","Наймите 3 воинов"],()=>[G.guards.length,3],{arms:2,tanga:80}],
[["20 atlas to'qing","Сотките 20 атласа"],()=>[G.made.atlas||0,20],{tanga:300}],
[["Buyuk shahar: 80 aholi","Великий город: 80 жителей"],()=>[G.pop,80],{tanga:800}]];
