"""src/ ichidagi fayllardan bitta index.html yig'adi: python3 build.py"""
from pathlib import Path
src = Path(__file__).parent / "src"
js = "{\n" + "".join((src / f"{n}.js").read_text(encoding="utf-8") for n in ("data", "art", "sim", "land", "ui")) + "}\n"
page = (src / "page.html").read_text(encoding="utf-8")
out = page.replace('<script src="game.js"></script>', "<script>\n" + js + "</script>")
(src.parent / "index.html").write_text(out, encoding="utf-8")
