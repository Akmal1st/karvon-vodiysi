"""src/ ichidagi fayllardan index.html va sw.js yig'adi: python3 build.py"""
import hashlib, json
from pathlib import Path
root = Path(__file__).parent
src = root / "src"
js = "{\n" + "".join((src / f"{n}.js").read_text(encoding="utf-8") for n in ("data", "art", "sim", "land", "ui")) + "}\n"
page = (src / "page.html").read_text(encoding="utf-8")
out = page.replace('<script src="game.js"></script>', "<script>\n" + js + "</script>")
(root / "index.html").write_text(out, encoding="utf-8")

# o'rnatilgan o'yin internetsiz ishlashi uchun keshlanadigan fayllar
files = ["index.html", "manifest.webmanifest"] + sorted(
    p.relative_to(root).as_posix() for d in ("icons", "sprites") for p in (root / d).iterdir() if p.is_file())
h = hashlib.sha256()
for f in files:
    h.update(f.encode()); h.update((root / f).read_bytes())
sw = (src / "sw.js").read_text(encoding="utf-8")
sw = sw.replace("__VERSION__", "karvon-" + h.hexdigest()[:10]).replace("__FILES__", json.dumps(["./"] + files))
(root / "sw.js").write_text(sw, encoding="utf-8")
