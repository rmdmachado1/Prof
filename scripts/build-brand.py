#!/usr/bin/env python3
"""
Builds every brand asset from the single source logo.

The source mark has a spelling error — it reads WEB DEVELOPEMENT. Rather than
re-typesetting that line in a substitute font (which would not match), the
extra E is cut out of the bitmap and the tail of the word is slid left to close
the gap. The original letterforms and tracking survive untouched.

Outputs: corrected master PNG, traced SVGs for the page, favicons, OG image.
"""
import re
import subprocess
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets-src' / 'logo-original.png'
PUB = ROOT / 'public'
OXBLOOD = (0x40, 0x16, 0x0D, 255)

# Measured from the source: bands of ink and the glyph runs inside the
# WEB DEVELOPEMENT line. Glyph 7 (x 415-421) is the spurious E.
BAND_MARK = (329, 273, 689, 594)      # monogram + hairline frame
BAND_LOCKUP = (311, 267, 695, 715)    # everything, including the strapline
TYPO_ROWS = (693, 713)
TYPO_CUT_X = 415                      # left edge of the extra E
TYPO_TAIL_X = 426                     # left edge of the M that follows it
SHIFT = TYPO_TAIL_X - TYPO_CUT_X      # 11px


def corrected_master() -> Image.Image:
    im = Image.open(SRC).convert('RGBA')
    top, bottom = TYPO_ROWS
    tail = im.crop((TYPO_TAIL_X, top, im.width, bottom))
    im.paste(OXBLOOD, (TYPO_CUT_X, top, im.width, bottom))
    im.paste(tail, (TYPO_CUT_X, top))
    return im


def trace(im: Image.Image, box, out: Path, ) -> None:
    """potrace the white ink inside `box` into a clean, tintable SVG."""
    crop = im.crop(box).convert('L').point(lambda p: 255 if p > 128 else 0).convert('1')
    pbm = ROOT / '.trace.pbm'
    raw = ROOT / '.trace.svg'
    crop.save(pbm)
    subprocess.run(
        ['potrace', '-s', '-i', '--flat', '-o', str(raw), str(pbm)], check=True
    )
    svg = raw.read_text()
    paths = re.findall(r'<path[^>]*d="([^"]+)"', svg)
    g = re.search(r'<g([^>]*)>', svg)
    transform = re.search(r'transform="([^"]+)"', g.group(1)).group(1) if g else ''
    w, h = crop.size
    # potrace emits points-per-inch units; the viewBox is restated in source
    # pixels so the paths scale predictably wherever the SVG is dropped in.
    body = '\n  '.join(
        f'<path d="{d}"/>' for d in paths
    )
    out.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'fill="currentColor" role="img">\n'
        f'  <g transform="{transform}">\n  {body}\n  </g>\n</svg>\n'
    )
    pbm.unlink(missing_ok=True)
    raw.unlink(missing_ok=True)
    print(f'  {out.name}: {len(paths)} paths, {out.stat().st_size / 1024:.1f} KB')


def main() -> None:
    PUB.mkdir(exist_ok=True)
    master = corrected_master()
    master.save(ROOT / 'assets-src' / 'logo-corrected.png')
    print('→ corrected master written (DEVELOPEMENT → DEVELOPMENT)')

    print('→ tracing SVGs')
    trace(master, BAND_MARK, PUB / 'logo-mark.svg')
    trace(master, BAND_LOCKUP, PUB / 'logo-lockup.svg')

    # Favicon: the monogram alone. The hairline frame is sub-pixel at 32px and
    # only muddies it, so the icon crops to the letterforms and relies on the
    # oxblood tile for the containing square.
    print('→ favicons')
    mark = master.crop(BAND_MARK)
    for size, name in ((180, 'apple-touch-icon.png'), (512, 'icon-512.png')):
        tile = Image.new('RGBA', (size, size), OXBLOOD)
        inner = int(size * 0.70)
        m = mark.copy()
        m.thumbnail((inner, inner), Image.LANCZOS)
        tile.paste(m, ((size - m.width) // 2, (size - m.height) // 2), m)
        tile.convert('RGB').save(PUB / name)
        print(f'  {name}')

    ico = []
    for size in (16, 32, 48):
        tile = Image.new('RGBA', (size, size), OXBLOOD)
        m = mark.copy()
        m.thumbnail((int(size * 0.78), int(size * 0.78)), Image.LANCZOS)
        tile.paste(m, ((size - m.width) // 2, (size - m.height) // 2), m)
        ico.append(tile.convert('RGB'))
    ico[1].save(PUB / 'favicon.ico', sizes=[(s, s) for s in (16, 32, 48)])
    print('  favicon.ico')

    # Open Graph: the link preview is the first thing a prospect sees when the
    # URL lands in a WhatsApp or email thread. Logo on oxblood, nothing else.
    print('→ og image')
    og = Image.new('RGBA', (1200, 630), OXBLOOD)
    lock = master.crop(BAND_LOCKUP)
    lock.thumbnail((1200, 430), Image.LANCZOS)
    og.paste(lock, ((1200 - lock.width) // 2, (630 - lock.height) // 2), lock)
    og.convert('RGB').save(PUB / 'og.png', quality=92)
    print(f'  og.png {og.size}')


if __name__ == '__main__':
    main()
