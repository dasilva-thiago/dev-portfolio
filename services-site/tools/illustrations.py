"""Ilustrações (sem texto) dos serviços para services.dasilva-thiago.dev.

Uso (na raiz do repo): python services-site/tools/illustrations.py
Gera WebP 960x600 em services-site/public/assets/img/servicos/.
"""
from pathlib import Path

from PIL import Image, ImageDraw

W, H = 960, 600
OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "img" / "servicos"

AMBER = (242, 176, 30)
INK = (35, 31, 22)
CREAM = (255, 253, 247)
LINE = (191, 177, 139)
GRAY = (200, 192, 172)
BLUE = (37, 99, 235)
GREEN = (22, 163, 74)
RED = (239, 68, 68)
WA = (37, 211, 102)


def canvas(top=(255, 243, 214), bottom=(246, 222, 166)) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (W, H), top)
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return img, d


def card(d, box, fill=CREAM, r=22, shadow=True):
    x0, y0, x1, y1 = box
    if shadow:
        d.rounded_rectangle([x0 + 8, y0 + 10, x1 + 8, y1 + 10], radius=r, fill=(214, 186, 120))
    d.rounded_rectangle(box, radius=r, fill=fill)


def bars(d, x, y, w, h, color=GRAY, n=4, step=26):
    for i in range(n):
        d.rounded_rectangle([x, y + i * step, x + w - (i * 37 % 90), y + i * step + h], radius=h // 2, fill=color)


def arrow(d, x, y, length=90, color=AMBER, width=14):
    d.line([(x, y), (x + length, y)], fill=color, width=width)
    d.polygon([(x + length, y - 24), (x + length + 34, y), (x + length, y + 24)], fill=color)


def check(d, cx, cy, r=34, ok=True):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GREEN if ok else RED)
    if ok:
        d.line([(cx - r * 0.45, cy), (cx - r * 0.1, cy + r * 0.38), (cx + r * 0.48, cy - r * 0.32)], fill=CREAM, width=10)
    else:
        k = r * 0.4
        d.line([(cx - k, cy - k), (cx + k, cy + k)], fill=CREAM, width=10)
        d.line([(cx - k, cy + k), (cx + k, cy - k)], fill=CREAM, width=10)


def sheet(d, x, y, cols=4, rows=6, cw=70, ch=40, header=GREEN):
    card(d, [x - 14, y - 14, x + cols * cw + 14, y + rows * ch + 14])
    for r in range(rows):
        for c in range(cols):
            fill = header if r == 0 else ((244, 240, 228) if r % 2 else CREAM)
            d.rectangle([x + c * cw, y + r * ch, x + (c + 1) * cw - 3, y + (r + 1) * ch - 3], fill=fill)
            if r:
                d.rounded_rectangle([x + c * cw + 12, y + r * ch + 15, x + c * cw + 12 + 18 + (r * 11 + c * 17) % 30, y + r * ch + 24], radius=4, fill=GRAY)


def chart(d, x, y, w=220, h=250):
    card(d, [x, y, x + w, y + h])
    vals = [0.35, 0.6, 0.45, 0.85, 0.7]
    bw = (w - 50) // len(vals)
    for i, v in enumerate(vals):
        bh = int((h - 50) * v)
        d.rounded_rectangle([x + 25 + i * bw + 4, y + h - 25 - bh, x + 25 + (i + 1) * bw - 6, y + h - 25], radius=6, fill=BLUE if i != 3 else AMBER)


def code(d, x, y, w=330, colors=(BLUE, GRAY, GREEN, GRAY, BLUE)):
    h = 70 + len(colors) * 38
    card(d, [x, y, x + w, y + h], fill=INK)
    for i, c in enumerate([RED, AMBER, GREEN]):
        d.ellipse([x + 22 + i * 26, y + 20, x + 38 + i * 26, y + 36], fill=c)
    for i, c in enumerate(colors):
        lw = [210, 260, 180, 240, 150][i % 5]
        d.rounded_rectangle([x + 30, y + 62 + i * 38, x + 30 + lw, y + 78 + i * 38], radius=8, fill=c)
    return h


def phone(d, x, y, w=250, h=470):
    d.rounded_rectangle([x + 10, y + 12, x + w + 10, y + h + 12], radius=40, fill=(214, 186, 120))
    d.rounded_rectangle([x, y, x + w, y + h], radius=40, fill=INK)
    d.rounded_rectangle([x + 14, y + 14, x + w - 14, y + h - 14], radius=30, fill=CREAM)
    d.rounded_rectangle([x + w // 2 - 40, y + 22, x + w // 2 + 40, y + 34], radius=6, fill=INK)
    return x + 14, y + 44, x + w - 14, y + h - 14


def sistemas():
    img, d = canvas()
    card(d, [90, 70, 870, 530])
    d.rounded_rectangle([90, 70, 870, 120], radius=22, fill=INK)
    d.rectangle([90, 100, 870, 120], fill=INK)
    for i, c in enumerate([RED, AMBER, GREEN]):
        d.ellipse([112 + i * 26, 88, 128 + i * 26, 104], fill=c)
    d.rectangle([90, 120, 250, 530], fill=(244, 234, 206))
    for i in range(6):
        d.rounded_rectangle([115, 150 + i * 52, 225, 168 + i * 52], radius=8, fill=AMBER if i == 1 else GRAY)
    for i, c in enumerate([BLUE, GREEN, AMBER]):
        d.rounded_rectangle([280 + i * 195, 150, 455 + i * 195, 240], radius=14, fill=(244, 240, 228))
        d.rounded_rectangle([300 + i * 195, 170, 340 + i * 195, 210], radius=10, fill=c)
        d.rounded_rectangle([355 + i * 195, 178, 435 + i * 195, 192], radius=7, fill=GRAY)
        d.rounded_rectangle([355 + i * 195, 200, 410 + i * 195, 214], radius=7, fill=INK)
    for r in range(5):
        y = 270 + r * 48
        d.rounded_rectangle([280, y, 840, y + 36], radius=8, fill=(244, 240, 228) if r % 2 else CREAM)
        d.rounded_rectangle([300, y + 12, 420, y + 24], radius=6, fill=GRAY)
        d.rounded_rectangle([480, y + 12, 560, y + 24], radius=6, fill=GRAY)
        d.rounded_rectangle([760, y + 8, 820, y + 28], radius=10, fill=GREEN if r % 3 else AMBER)
    return img


def planilhas():
    img, d = canvas()
    sheet(d, 110, 150)
    arrow(d, 440, 300)
    chart(d, 620, 165)
    return img


def apps_script():
    img, d = canvas()
    code(d, 90, 150)
    arrow(d, 455, 300)
    sheet(d, 610, 170, cols=3, rows=5)
    check(d, 820, 170)
    return img


def sites():
    img, d = canvas()
    x0, y0, x1, y1 = phone(d, 355, 65)
    d.rounded_rectangle([x0 + 16, y0 + 16, x1 - 16, y0 + 140], radius=16, fill=AMBER)
    d.rounded_rectangle([x0 + 32, y0 + 44, x0 + 160, y0 + 62], radius=9, fill=INK)
    d.rounded_rectangle([x0 + 32, y0 + 74, x0 + 130, y0 + 88], radius=7, fill=CREAM)
    for i in range(2):
        d.rounded_rectangle([x0 + 16 + i * 104, y0 + 160, x0 + 110 + i * 104, y0 + 250], radius=14, fill=(244, 240, 228))
    bars(d, x0 + 20, y0 + 275, 180, 12, n=3, step=24)
    d.rounded_rectangle([x0 + 16, y1 - 70, x1 - 16, y1 - 22], radius=24, fill=WA)
    d.ellipse([x0 + 34, y1 - 60, x0 + 62, y1 - 32], fill=CREAM)
    d.rounded_rectangle([x0 + 76, y1 - 52, x1 - 40, y1 - 40], radius=6, fill=CREAM)
    for i, (x, y) in enumerate([(150, 150), (700, 230), (170, 380)]):
        card(d, [x, y, x + 110, y + 90])
        d.ellipse([x + 20, y + 22, x + 46, y + 48], fill=[BLUE, GREEN, AMBER][i])
        d.rounded_rectangle([x + 56, y + 28, x + 92, y + 40], radius=6, fill=GRAY)
        d.rounded_rectangle([x + 20, y + 60, x + 90, y + 70], radius=5, fill=GRAY)
    return img


def comercio():
    img, d = canvas()
    x0, y0, x1, y1 = phone(d, 140, 65)
    d.rounded_rectangle([x0 + 16, y0 + 16, x1 - 16, y0 + 70], radius=14, fill=INK)
    d.rounded_rectangle([x0 + 34, y0 + 36, x0 + 130, y0 + 50], radius=7, fill=AMBER)
    for i in range(4):
        y = y0 + 90 + i * 72
        d.rounded_rectangle([x0 + 16, y, x1 - 16, y + 60], radius=12, fill=(244, 240, 228))
        d.rounded_rectangle([x0 + 28, y + 10, x0 + 68, y + 50], radius=10, fill=[AMBER, GREEN, BLUE, RED][i])
        d.rounded_rectangle([x0 + 80, y + 16, x0 + 170, y + 28], radius=6, fill=GRAY)
        d.rounded_rectangle([x0 + 80, y + 36, x0 + 130, y + 46], radius=5, fill=INK)
    # QR code
    qx, qy, s = 500, 120, 16
    card(d, [qx - 30, qy - 30, qx + 13 * s + 30, qy + 13 * s + 30])
    pattern = [
        "1111111011111", "1000001010001", "1011101110101", "1011101001101", "1000001011001", "1111111010111",
        "0001000110100", "1011011101011", "0100100011001", "1111111010110", "1000001101011", "1011101011101", "1111111010011",
    ]
    for r, row in enumerate(pattern):
        for c, v in enumerate(row):
            if v == "1":
                d.rectangle([qx + c * s, qy + r * s, qx + (c + 1) * s - 1, qy + (r + 1) * s - 1], fill=INK)
    # map pin
    px, py = 760, 420
    d.ellipse([px - 55, py - 55, px + 55, py + 55], fill=RED)
    d.polygon([(px - 45, py + 25), (px + 45, py + 25), (px, py + 110)], fill=RED)
    d.ellipse([px - 22, py - 22, px + 22, py + 22], fill=CREAM)
    for i in range(5):
        d.regular_polygon((560 + i * 34, 440, 13), 5, rotation=-90, fill=AMBER)
    return img


def bugs():
    img, d = canvas()
    code(d, 70, 150, colors=(BLUE, GRAY, RED, GRAY, BLUE))
    check(d, 390, 160, ok=False)
    arrow(d, 430, 300)
    code(d, 560, 150, colors=(BLUE, GRAY, GREEN, GRAY, BLUE))
    check(d, 880, 160)
    return img


def hero():
    """Notebook com sistema + celular com WhatsApp + cartão de gráfico: os três serviços em uma cena."""
    img, d = canvas()
    # notebook
    card(d, [70, 90, 640, 450])
    d.rounded_rectangle([70, 90, 640, 130], radius=22, fill=INK)
    d.rectangle([70, 112, 640, 130], fill=INK)
    for i, c in enumerate([RED, AMBER, GREEN]):
        d.ellipse([92 + i * 24, 103, 106 + i * 24, 117], fill=c)
    d.rectangle([70, 130, 190, 450], fill=(244, 234, 206))
    for i in range(5):
        d.rounded_rectangle([92, 156 + i * 46, 168, 172 + i * 46], radius=8, fill=AMBER if i == 0 else GRAY)
    for i, c in enumerate([BLUE, GREEN]):
        d.rounded_rectangle([215 + i * 205, 156, 405 + i * 205, 236], radius=14, fill=(244, 240, 228))
        d.rounded_rectangle([233 + i * 205, 174, 271 + i * 205, 212], radius=10, fill=c)
        d.rounded_rectangle([285 + i * 205, 182, 385 + i * 205, 196], radius=7, fill=GRAY)
        d.rounded_rectangle([285 + i * 205, 204, 345 + i * 205, 218], radius=7, fill=INK)
    for r in range(4):
        y = 262 + r * 44
        d.rounded_rectangle([215, y, 615, y + 32], radius=8, fill=(244, 240, 228) if r % 2 else CREAM)
        d.rounded_rectangle([232, y + 10, 340, y + 22], radius=6, fill=GRAY)
        d.rounded_rectangle([545, y + 7, 598, y + 25], radius=9, fill=GREEN if r % 2 else AMBER)
    d.rounded_rectangle([30, 450, 680, 478], radius=14, fill=INK)
    # gráfico flutuante
    chart(d, 470, 320, w=180, h=180)
    # celular com conversa de WhatsApp
    x0, y0, x1, y1 = phone(d, 690, 70, w=210, h=420)
    d.rounded_rectangle([x0, y0 - 4, x1, y0 + 46], radius=12, fill=WA)
    d.ellipse([x0 + 12, y0 + 6, x0 + 40, y0 + 34], fill=CREAM)
    d.rounded_rectangle([x0 + 50, y0 + 14, x0 + 130, y0 + 26], radius=6, fill=CREAM)
    for i, (left, w) in enumerate([(True, 120), (False, 140), (True, 100), (False, 130)]):
        y = y0 + 70 + i * 62
        bx0 = x0 + 12 if left else x1 - 12 - w
        d.rounded_rectangle([bx0, y, bx0 + w, y + 44], radius=14, fill=(244, 240, 228) if left else (209, 247, 222))
        d.rounded_rectangle([bx0 + 12, y + 16, bx0 + w - 24, y + 28], radius=6, fill=GRAY)
    check(d, x1 - 20, y1 - 40, r=26)
    return img


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in [("hero", hero), ("sistemas", sistemas), ("planilhas", planilhas), ("apps-script", apps_script),
                     ("sites", sites), ("comercio-local", comercio), ("bugs", bugs)]:
        path = OUT / f"{name}.webp"
        fn().save(path, "WEBP", quality=82)
        print(path, path.stat().st_size // 1024, "KB")
