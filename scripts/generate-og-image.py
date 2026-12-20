from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "og-image.png"
WIDTH, HEIGHT = 1200, 630
BACKGROUND = "#f5ecc2"
INK = "#34454c"


def load_font(candidates: tuple[str, ...], size: int) -> ImageFont.FreeTypeFont:
    for candidate in candidates:
        if Path(candidate).is_file():
            return ImageFont.truetype(candidate, size)
    raise FileNotFoundError(f"Could not find a supported font in: {candidates}")


serif = load_font(
    (
        "/System/Library/Fonts/Supplemental/Georgia.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "C:/Windows/Fonts/georgia.ttf",
    ),
    112,
)
mono = load_font(
    (
        "/System/Library/Fonts/Menlo.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        "C:/Windows/Fonts/consola.ttf",
    ),
    28,
)

image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
draw = ImageDraw.Draw(image)

name = "Manav Dhupar."
name_bounds = draw.textbbox((0, 0), name, font=serif)
name_width = name_bounds[2] - name_bounds[0]
while name_width > WIDTH - 100:
    serif = load_font(
        (
            "/System/Library/Fonts/Supplemental/Georgia.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
            "C:/Windows/Fonts/georgia.ttf",
        ),
        serif.size - 2,
    )
    name_bounds = draw.textbbox((0, 0), name, font=serif)
    name_width = name_bounds[2] - name_bounds[0]

name_x = (WIDTH - name_width) / 2 - name_bounds[0]
name_y = 208 - name_bounds[1]
draw.text((name_x, name_y), name, font=serif, fill=INK)

tagline = "Aspiring ML & MLOps engineer"
tagline_bounds = draw.textbbox((0, 0), tagline, font=mono)
tagline_width = tagline_bounds[2] - tagline_bounds[0]
tagline_x = (WIDTH - tagline_width) / 2 - tagline_bounds[0]
tagline_y = 375 - tagline_bounds[1]
draw.text((tagline_x, tagline_y), tagline, font=mono, fill=INK)

image.save(OUTPUT, format="PNG", optimize=True)
print(f"Generated {OUTPUT} ({WIDTH}x{HEIGHT})")
