# Karvon vodiysi

Ipak yo'li muhitidagi shahar qurish strategiyasi. Brauzerda ishlaydi, o'zbek va rus tillarida.

Daryodan ariq torting, dala va ustaxonalar quring, karvonlar jo'nating, qish, qurg'oqchilik, yong'in va qaroqchilarga tayyor turing.

## O'ynash

`index.html` faylini brauzerda oching. O'rnatish kerak emas. Shriftlar Google Fonts'dan yuklanadi, internet bo'lmasa oddiy shrift ishlatiladi.

- Xaritani suring, ikki barmoq yoki g'ildirak bilan kattalashtiring.
- Binolarni saroyga olib boradigan yo'l yoniga quring.
- Yo'l va ariqni barmoq yoki sichqoncha bilan chizing.
- Kompyuterda: strelkalar xaritani suradi, probel pauza qiladi, Esc bekor qiladi.

## O'rnatish

O'yin GitHub Pages'dan ochilganda uni ilova kabi o'rnatish mumkin. O'rnatilgan o'yin bosh ekrandan ochiladi va internetsiz ham ishlaydi (barcha rasmlar birinchi ochilishda keshlanadi).

- Android va kompyuterda (Chrome, Edge): menyudagi yoki bosh sahifadagi «O'yinni o'rnatish» tugmasi, yoki manzil satridagi o'rnatish belgisi.
- iPhone va iPad'da (Safari): «Ulashish» tugmasi → «Bosh ekranga qo'shish».

O'yin brauzerda saqlanadi. Boshqa qurilmaga menyudagi saqlash kodi orqali o'tkaziladi.

## Kod

| Fayl | Vazifasi |
|---|---|
| `src/data.js` | Binolar, resurslar, kashfiyotlar, vazifalar va tarjimalar |
| `src/art.js` | Kod bilan chizilgan grafika |
| `src/sim.js` | Xarita, iqtisod, ofatlar, hujumlar, saqlash |
| `src/land.js` | Yer, daryo, yo'llar, kecha-kunduz yorug'ligi |
| `src/ui.js` | Chizish, panellar, boshqaruv |
| `src/page.html` | Sahifa va uslublar |
| `src/sw.js` | Internetsiz ishlash (service worker), `build.py` undan `sw.js` yasaydi |
| `manifest.webmanifest`, `icons/` | O'rnatiladigan ilova nomi va belgilari |

O'zgartirishdan keyin `python3 build.py` buyrug'i `index.html` va `sw.js` ni qayta yig'adi. `sw.js` ichidagi versiya fayllar o'zgarganda o'zi yangilanadi, shunda o'rnatilgan o'yin ham yangi versiyani oladi.

## Balans boti

`node tools/bot.js [xaritalar=20] [yillar=8] [--peace] [--verbose]` o'yinni brauzersiz, bir nechta xaritada o'ynaydi va vazifalar qachon bajarilgani, aholi, tanga manbalari, ochlik va hujumlar haqida xulosa chiqaradi. Bot `src/data.js` va `src/sim.js` ni o'zgartirmasdan yuklaydi, faqat `ui.js` dagi tugma amallarini (sotish, karvon, navkar yollash va h.k.) takrorlaydi, shuning uchun ular o'zgarsa botni ham yangilash kerak.

## Grafika: 3D modellardan pishirilgan rasmlar

Binolar, daraxtlar va qoyalar `art3d/` dagi Three.js modellaridan oldindan rasmga
aylantiriladi va `sprites/` papkasidan yuklanadi. O'yin o'zi oddiy 2D canvas bo'lib qoladi.

```
node tools/bake.js   # sprites/ ni qayta yasaydi (playwright + chromium kerak)
python3 build.py     # index.html ni yig'adi
```

`sprites/` bo'lmasa yoki rasm topilmasa, o'yin eski kodda chizilgan rasmlarga qaytadi.
`index.html` bilan birga `sprites/` papkasi ham kerak.
