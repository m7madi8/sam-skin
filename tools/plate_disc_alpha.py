"""Remove light matte from plate-disc source; write transparent PNG + WebP."""
from PIL import Image
import os

ROOT = os.path.join(os.path.dirname(__file__), "..", "img", "hanin")
SRC = os.path.join(ROOT, "plate-disc.jpg")


def bg_color(im):
    w, h = im.size
    pts = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (0, h // 2)]
    rs = gs = bs = []
    for x, y in pts:
        r, g, b = im.getpixel((x, y))[:3]
        rs.append(r)
        gs.append(g)
        bs.append(b)
    return (sum(rs) // len(rs), sum(gs) // len(gs), sum(bs) // len(bs))


def keyed_rgba(im, tol=32, soft=55):
    im = im.convert("RGBA")
    bg = bg_color(im)
    out = []
    for r, g, b, a in im.getdata():
        dist = abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2])
        lum = (r + g + b) / 3
        if dist < tol or lum > 248:
            out.append((r, g, b, 0))
        elif dist < soft:
            alpha = int(255 * (dist - tol) / max(1, soft - tol))
            out.append((r, g, b, min(a, alpha)))
        else:
            out.append((r, g, b, a))
    im.putdata(out)
    return im


def main():
    im = Image.open(SRC)
    rgba = keyed_rgba(im)
    rgba.save(os.path.join(ROOT, "plate-disc.png"), optimize=True)
    rgba.save(os.path.join(ROOT, "plate-disc.webp"), "WEBP", quality=92, method=6)
    small = rgba.resize((700, 700), Image.Resampling.LANCZOS)
    small.save(os.path.join(ROOT, "plate-disc-700.webp"), "WEBP", quality=90, method=6)
    print("wrote plate-disc.png, plate-disc.webp, plate-disc-700.webp")


if __name__ == "__main__":
    main()