# Karvon vodiysi

Ipak yo'li muhitidagi shahar qurish strategiyasi. Brauzerda ishlaydi, o'zbek va rus tillarida.

Daryodan ariq torting, dala va ustaxonalar quring, karvonlar jo'nating, qish, qurg'oqchilik, yong'in va qaroqchilarga tayyor turing.

## O'ynash

`index.html` faylini brauzerda oching. O'rnatish kerak emas. Shriftlar Google Fonts'dan yuklanadi, internet bo'lmasa oddiy shrift ishlatiladi.

- Xaritani suring, ikki barmoq yoki g'ildirak bilan kattalashtiring.
- Binolarni saroyga olib boradigan yo'l yoniga quring.
- Yo'l va ariqni barmoq yoki sichqoncha bilan chizing.
- Kompyuterda: strelkalar xaritani suradi, probel pauza qiladi, Esc bekor qiladi.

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

O'zgartirishdan keyin `python3 build.py` buyrug'i `index.html` ni qayta yig'adi.

## Balans boti

`node tools/bot.js [xaritalar=20] [yillar=8] [--peace] [--verbose]` o'yinni brauzersiz, bir nechta xaritada o'ynaydi va vazifalar qachon bajarilgani, aholi, tanga manbalari, ochlik va hujumlar haqida xulosa chiqaradi. Bot `src/data.js` va `src/sim.js` ni o'zgartirmasdan yuklaydi, faqat `ui.js` dagi tugma amallarini (sotish, karvon, navkar yollash va h.k.) takrorlaydi, shuning uchun ular o'zgarsa botni ham yangilash kerak.
