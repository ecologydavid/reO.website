# Partner marks for the brand wall, all made to one rule (v1.5.0, by request).
#
#   python -I -X utf8 tools/logos.py            every mark in src/data/logo-wall.json
#   python -I -X utf8 tools/logos.py delta ase  only these ids
#
# Why: the wall drew each source file (banners of every size, with white margins, grey plates, a red field) into the
# same wide strip, fitted by its outer box. A square mark was held to the strip's height and came out small; a long
# wordmark filled the width and came out large; marks with thin lettering looked fainter still. The owner asked for
# one comfortable size for all, and the same rule for every mark added later (2026-11-26).
#
# What this does, for every mark:
#   1. Background off. A transparent source keeps its alpha. Otherwise the plate colour (`image.background`, or read
#      from the picture's border) is removed and antialiased edges are un-mixed from it, so no white or grey fringe is
#      left. `image.matteMode: "monochrome"` (DCC: black and white ink on a red field) keeps the ink as one dark shape.
#   2. Trimmed to the ink itself (inside `image.bounds` when the source holds more than the mark).
#   3. As large as the box allows (v1.18.0, owner 2026-11-30: "再大一點讓文字清晰……三秒內就能看出這是哪間廠商"): each mark
#      is fitted into the box (88% × 78% of the canvas), so a long wordmark runs the full width and an upright or
#      square mark the full height. Only a mark that would then be much heavier than the rest (a short, wide block
#      such as 日月光 or BIG DATA) is brought back to AREA_MAX. A light correction for weight follows: thin lines or
#      small lettering up to 8% larger, a solid block up to 8% smaller, always inside the box.
#      (Until v1.17: every mark had the same area and long wordmarks stopped at 68% of the tile, which left the small
#      lettering in them unreadable.)
#   4. Centred on a transparent 2:1 canvas, 640 × 320: the mark's part of the tile, above the partner's name (the
#      name is text in LogoWall.jsx). The tile shows the canvas whole, so the size is decided here and nowhere else.
#
# Small print inside a mark (an English subtitle, a slogan, a ring of tiny letters beside the name) cannot be read on
# the wall and only makes the name smaller, so it is left out (owner, 2026-11-30): `bounds` crops it off when it is a
# line of its own at the top or bottom; `erase` [[x, y, w, h], …] (source pixels) blanks it when it sits beside the
# emblem. The emblem and the main name are never changed.
#
# Adding a partner: put the largest clean file available (plain background or transparent; an SVG is drawn to a PNG
# 1600px wide first) in tools/logo-sources/<id>.png, add its entry to logo-wall.json with `image.file` naming it
# (`bounds` [x, y, w, h] only if the file holds more than the mark; `source` = the public page it came from), run this
# script, look at the sheet it writes (.cache/logos-sheet.png) and commit. Do not size a mark by hand in CSS.
# (The first 39 marks name a photo on the site with `image.src` instead; both work.)
# Options: `background` [r, g, b] when the plate is not the border's colour (今周刊: a red block, on white);
# `ink` [r, g, b] for a one-colour mark published only in white (Kanari, 台北愛樂); a mark made for dark grounds that
# has colours of its own keeps its file and gets an ink tile instead (`tone` in LogoWall.jsx: 木客, 木田工場).
# A source smaller than the size it is drawn at is listed as "enlarged": ask the partner for a vector or larger file.
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
data_file = root / 'src/data/logo-wall.json'
out_dir = root / 'public/assets/logos'
CANVAS = (640, 320)                      # 2:1, the mark's part of the tile; about 3 times the largest tile on screen
BOX_W, BOX_H = 0.88 * CANVAS[0], 0.78 * CANVAS[1]
AREA_MAX = 0.40 * CANVAS[0] * CANVAS[1]  # a mark covers at most 40% of the canvas (a square one fills the height)
INK = 0.28                               # the share of ink in its box at which no weight correction is made

def plate(rgb):
    """The background colour: the commonest colour along the picture's border."""
    edge = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]).astype(np.int32)
    keys, counts = np.unique((edge // 4) * 4 + 2, axis=0, return_counts=True)
    return keys[counts.argmax()].tolist()

def cut_out(im, background, mode):
    """RGBA with the plate removed (the browser code this replaces did the same: clearMatte in brandArtwork.js)."""
    rgba = np.asarray(im.convert('RGBA')).astype(np.float32)
    rgb, alpha = rgba[..., :3], rgba[..., 3] / 255
    if alpha.min() < 0.98:                                   # the source is already cut out
        return np.dstack([rgb, alpha * 255]).astype(np.uint8)
    bg = np.array(background if background else plate(rgb), np.float32)
    distance = np.abs(rgb - bg).max(axis=2)
    if mode == 'monochrome':
        # Black and white ink on a coloured field: how far each pixel has moved from the field towards either ink.
        light = rgb[..., 1] + rgb[..., 2] > bg[1] + bg[2] + 20
        towards_white = ((rgb - bg) / np.maximum(255 - bg, 1)).max(axis=2)
        towards_black = ((bg - rgb) / np.maximum(bg, 1)).max(axis=2)
        cover = np.clip(np.where(light, towards_white, towards_black), 0, 1)
        cover[distance <= 12] = 0
        ink = np.zeros_like(rgb)                             # one dark shape, as the wall has shown it since v29
        return np.dstack([ink, cover * 255 * 0.78]).astype(np.uint8)
    cover = np.clip((distance - 12) / 30, 0, 1)
    # Un-mix the antialiased edge from the plate, so no fringe of the old background is left.
    safe = np.maximum(cover, 1e-3)[..., None]
    colour = np.where(cover[..., None] < 1, (rgb - bg * (1 - safe)) / safe, rgb)
    return np.dstack([np.clip(colour, 0, 255), cover * alpha * 255]).astype(np.uint8)

def make(logo):
    image = logo['image']
    # `file` is a source kept in the repository only (tools/logo-sources, not published); `src` one that is on the site.
    im = Image.open(root / image['file'] if image.get('file') else root / 'public' / image['src'].lstrip('/'))
    if image.get('bounds'):
        x, y, w, h = image['bounds']
        pad = 6                                              # a little room, so the trim below finds the true edge
        im = im.crop((max(0, x - pad), max(0, y - pad), min(im.width, x + w + pad), min(im.height, y + h + pad)))
    art = cut_out(im, image.get('background'), image.get('matteMode'))
    if image.get('erase'):
        # Small print beside the emblem, in source pixels; the crop above moved the origin.
        ox, oy = (max(0, image['bounds'][0] - 6), max(0, image['bounds'][1] - 6)) if image.get('bounds') else (0, 0)
        art = art.copy()
        for x, y, w, h in image['erase']:
            art[max(0, y - oy):max(0, y - oy + h), max(0, x - ox):max(0, x - ox + w), 3] = 0
    if image.get('ink'):
        # A one-colour mark whose only public file is the white one (made for dark grounds): the same shape in ink.
        art = art.copy(); art[..., :3] = image['ink']
    solid = art[..., 3] > 40
    if not solid.any():
        raise SystemExit(f"{logo['id']}: nothing left after removing the background")
    rows, cols = np.where(solid.any(axis=1))[0], np.where(solid.any(axis=0))[0]
    art = art[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]
    h, w = art.shape[:2]
    ratio, ink = w / h, float(art[..., 3].mean() / 255)
    weight = min(1.08, max(0.92, (INK / max(ink, 0.02)) ** 0.2))
    scale = min(BOX_W / w, BOX_H / h)
    scale *= min(1, (AREA_MAX / (w * h * scale * scale)) ** 0.5)
    scale = min(scale * weight, BOX_W / w, BOX_H / h)
    fit = scale < min(BOX_W / w, BOX_H / h) * 0.999
    tw, th = max(1, round(w * scale)), max(1, round(h * scale))
    mark = Image.fromarray(art, 'RGBA').resize((tw, th), Image.LANCZOS)
    canvas = Image.new('RGBA', CANVAS, (0, 0, 0, 0))
    canvas.alpha_composite(mark, ((CANVAS[0] - tw) // 2, (CANVAS[1] - th) // 2))
    out_dir.mkdir(parents=True, exist_ok=True)
    canvas.save(out_dir / f"{logo['id']}.webp", 'WEBP', quality=92, method=6, exact=False)
    logo['mark'] = {'src': f"/assets/logos/{logo['id']}.webp", 'width': CANVAS[0], 'height': CANVAS[1]}
    return {'id': logo['id'], 'source': (w, h), 'drawn': (tw, th), 'ratio': ratio, 'ink': ink, 'weight': weight, 'limited': fit, 'enlarged': tw / w}, canvas

only = set(sys.argv[1:])
logos = json.loads(data_file.read_text(encoding='utf8'))
made = [(logo, *make(logo)) for logo in logos if not only or logo['id'] in only]
raw = data_file.read_text(encoding='utf8')
data_file.write_text(json.dumps(logos, ensure_ascii=False, indent=2 if raw.startswith('[\n') else None, separators=None if raw.startswith('[\n') else (',', ':')) + ('\n' if raw.endswith('\n') else ''), encoding='utf8')

# A sheet to look at: every mark on its tile (white, or ink for marks drawn in white), in the wall's eight columns,
# at about the size a 1440px-wide screen shows it.
dark = {'muke', 'muteam'}
cell = (CANVAS[0] // 4, CANVAS[1] // 4)
sheet = Image.new('RGB', (8 * (cell[0] + 8) + 8, ((len(made) + 7) // 8) * (cell[1] + 8) + 8), '#f4f2ec')
for i, (logo, info, canvas) in enumerate(made):
    tile = Image.new('RGBA', CANVAS, '#1f2320' if logo['id'] in dark else '#ffffff')
    tile.alpha_composite(canvas)
    sheet.paste(tile.convert('RGB').resize(cell, Image.LANCZOS), (8 + (i % 8) * (cell[0] + 8), 8 + (i // 8) * (cell[1] + 8)))
(root / '.cache').mkdir(exist_ok=True)
sheet.save(root / '.cache/logos-sheet.png')
for logo, info, _ in made:
    note = ('  held to the area limit' if info['limited'] else '') + (f"  ENLARGED ×{info['enlarged']:.2f}: ask for a larger file" if info['enlarged'] > 1.15 else '')
    print(f"{info['id']:<16} source {info['source'][0]:>4}×{info['source'][1]:<4} ratio {info['ratio']:>5.2f}  ink {info['ink']:.2f}  weight ×{info['weight']:.2f}  drawn {info['drawn'][0]}×{info['drawn'][1]}{note}")
print(f"{len(made)} marks → {out_dir.relative_to(root)}; sheet: .cache/logos-sheet.png")
