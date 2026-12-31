"""python sheet.py <screenshot folder> [out.png]  ->  one contact sheet with the last click of every slide"""
import pathlib, sys
from PIL import Image
d = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else d.with_suffix(".sheet.png")
last = {}
for f in d.glob("*_*.png"):
    a, b = f.stem.split("_"); last[a] = max(last.get(a, 0), int(b))
im = [Image.open(d / f"{a}_{b}.png").convert("RGB").resize((640, 360)) for a, b in sorted(last.items())]
s = Image.new("RGB", (1920, 360 * -(-len(im) // 3)))
for k, i in enumerate(im): s.paste(i, (k % 3 * 640, k // 3 * 360))
s.save(out); print(out)
