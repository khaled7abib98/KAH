#!/usr/bin/env python3
"""
KAH — logo strip builder
------------------------
Scans a folder of PNG logos, and for every logo it finds:
  • trims empty space,
  • turns it into a clean white mark (alpha kept), so mixed black/colour logos look like one family,
  • fits it centred inside the same 384×192 frame (same visual weight for wide and tall marks),
  • writes it to assets/logos/<slug>.png
Then it writes assets/logos/logos.json, which the website reads.

Usage (from the site folder):
    python3 tools/build-logos.py "/path/to/PNG LOGOS"

Re-run it any time you add or remove logos. Names and Behance links you
edit by hand in logos.json are kept on the next run (matched by file name).
Needs Pillow:  pip install pillow
"""
import json, re, sys, unicodedata
from pathlib import Path
from PIL import Image

FRAME_W, FRAME_H = 384, 192          # every logo ends up in this frame
BOX_W, BOX_H = 320, 136              # max size of the mark inside the frame
MAX_UPSCALE = 1.8                    # don't blow small PNGs up too much

SITE = Path(__file__).resolve().parent.parent
OUT = SITE / "assets" / "logos"


def slugify(name: str) -> str:
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()   # web-safe file names
    s = re.sub(r"[^\w\s-]", "", s).strip().lower()
    s = re.sub(r"[\s_-]+", "-", s).strip("-")
    return s or "logo"


def guess_name(stem: str) -> str:
    s = re.sub(r"(?i)\b(final|logo|vector smart object|\d{4})\b", " ", stem)
    s = re.sub(r"[-_]+\d+$", "", s)
    s = re.sub(r"\s+", " ", s).strip(" -_")
    return s.title() if s and s.isascii() else (s or stem)


def process(src: Path, dst: Path):
    im = Image.open(src).convert("RGBA")
    alpha = im.getchannel("A")
    # logos saved on white with no transparency: build alpha from darkness
    if alpha.getextrema() == (255, 255):
        alpha = im.convert("L").point(lambda v: 255 - v)
    bbox = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
    if not bbox:
        return False
    alpha = alpha.crop(bbox)
    w, h = alpha.size
    k = min(BOX_W / w, BOX_H / h, MAX_UPSCALE)
    alpha = alpha.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    white = Image.new("RGBA", alpha.size, (255, 255, 255, 0))
    white.putalpha(alpha)
    frame = Image.new("RGBA", (FRAME_W, FRAME_H), (255, 255, 255, 0))
    frame.alpha_composite(white, ((FRAME_W - alpha.width) // 2, (FRAME_H - alpha.height) // 2))
    frame.save(dst)
    return True


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    src_dir = Path(sys.argv[1]).expanduser()
    OUT.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT / "logos.json"
    old = {}
    if manifest_path.exists():
        for item in json.loads(manifest_path.read_text("utf-8")):
            old[item.get("source", "")] = item

    files = sorted(p for p in src_dir.iterdir()
                   if p.suffix.lower() == ".png" and not p.name.startswith("._") and not p.name.startswith("."))
    items, used = [], set()
    for p in files:
        slug = slugify(p.stem)
        while slug in used:
            slug += "-2"
        used.add(slug)
        if not process(p, OUT / f"{slug}.png"):
            print("skipped (empty):", p.name); continue
        prev = old.get(p.name, {})
        items.append({
            "file": f"{slug}.png",
            "source": p.name,
            "name": prev.get("name") or guess_name(p.stem),
            "url": prev.get("url", "")
        })
        print("✓", p.name, "→", f"{slug}.png")

    # remove generated files whose source logo was deleted
    keep = {i["file"] for i in items}
    for f in OUT.glob("*.png"):
        if f.name not in keep:
            f.unlink()
    manifest_path.write_text(json.dumps(items, ensure_ascii=False, indent=2), "utf-8")
    print(f"\n{len(items)} logos → {manifest_path}")


if __name__ == "__main__":
    main()
