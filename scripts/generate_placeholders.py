"""
Generates branded placeholder images so the site builds and previews correctly.
These are clearly-labelled placeholders meant to be swapped for real product
photography before going live -- see PLACEHOLDER_IMAGES.md in the project root.
"""
from PIL import Image, ImageDraw, ImageFont
import os

OUT_DIR = "public/images"
os.makedirs(OUT_DIR, exist_ok=True)

NAVY = (27, 42, 74)
RED = (200, 16, 46)
PAPER = (250, 247, 240)
PAPER_DIM = (241, 236, 223)
CHARCOAL = (35, 33, 29)

def get_font(size, bold=True):
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def draw_seal_badge(draw, cx, cy, r, color):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=4)
    draw.ellipse([cx - r + 8, cy - r + 8, cx + r - 8, cy + r - 8], outline=color, width=2)

def make_product_image(filename, label, size=(1000, 1000)):
    img = Image.new("RGB", size, PAPER_DIM)
    draw = ImageDraw.Draw(img)

    # subtle border
    draw.rectangle([20, 20, size[0]-20, size[1]-20], outline=NAVY, width=3)

    # seal badge graphic
    cx, cy = size[0] // 2, size[1] // 2 - 60
    draw_seal_badge(draw, cx, cy, 160, RED)

    font_label = get_font(22)
    draw.text((cx, cy), "STAMP", font=font_label, fill=RED, anchor="mm")

    # product name
    font_name = get_font(40)
    lines = label.split(" / ")
    y = cy + 230
    for line in lines:
        draw.text((cx, y), line, font=font_name, fill=NAVY, anchor="mm")
        y += 50

    # footer tag
    font_small = get_font(22, bold=False)
    draw.text((cx, size[1] - 60), "Placeholder image — replace with real product photo", font=font_small, fill=CHARCOAL, anchor="mm")

    img.save(os.path.join(OUT_DIR, filename), "JPEG", quality=85)
    print(f"created {filename}")

def make_hero_image(filename, size=(1200, 1200)):
    img = Image.new("RGB", size, NAVY)
    draw = ImageDraw.Draw(img)
    cx, cy = size[0] // 2, size[1] // 2
    draw_seal_badge(draw, cx, cy, 320, (255, 255, 255))
    draw_seal_badge(draw, cx, cy, 260, RED)
    font = get_font(54)
    draw.text((cx, cy - 20), "RUBBERSTAMP", font=font, fill=(255,255,255), anchor="mm")
    draw.text((cx, cy + 40), "KENYA", font=font, fill=RED, anchor="mm")
    font_small = get_font(24, bold=False)
    draw.text((cx, size[1]-60), "Placeholder hero image — replace with real photo", font=font_small, fill=(255,255,255), anchor="mm")
    img.save(os.path.join(OUT_DIR, filename), "JPEG", quality=85)
    print(f"created {filename}")

def make_og_image(filename, size=(1200, 630)):
    img = Image.new("RGB", size, PAPER)
    draw = ImageDraw.Draw(img)
    draw_seal_badge(draw, 220, size[1]//2, 140, RED)
    font_big = get_font(58)
    font_med = get_font(32, bold=False)
    draw.text((420, 230), "Rubber Stamps &", font=font_big, fill=NAVY, anchor="lm")
    draw.text((420, 300), "Company Seals", font=font_big, fill=RED, anchor="lm")
    draw.text((420, 370), "Nairobi, Kenya", font=font_med, fill=CHARCOAL, anchor="lm")
    img.save(os.path.join(OUT_DIR, filename), "JPEG", quality=85)
    print(f"created {filename}")

def make_logo(filename, size=(512, 512)):
    img = Image.new("RGBA", size, (0,0,0,0))
    draw = ImageDraw.Draw(img)
    cx, cy = size[0]//2, size[1]//2
    draw.ellipse([cx-220, cy-220, cx+220, cy+220], outline=NAVY, width=14)
    draw.ellipse([cx-180, cy-180, cx+180, cy+180], outline=RED, width=6)
    font = get_font(64)
    draw.text((cx, cy-30), "RK", font=font, fill=NAVY, anchor="mm")
    font2 = get_font(28, bold=False)
    draw.text((cx, cy+50), "KENYA", font=font2, fill=RED, anchor="mm")
    img.save(os.path.join(OUT_DIR, filename), "PNG")
    print(f"created {filename}")

products = [
    ("plain-text-stamp.jpg", "Plain Text / Stamp"),
    ("dater-stamp.jpg", "Self-Inking / Dater Stamp"),
    ("heavy-duty-stamp.jpg", "Heavy-Duty / Stamp"),
    ("time-dater-stamp.jpg", "Time & Dater / Stamp"),
    ("pocket-rubber-stamp.jpg", "Pocket / Rubber Stamp"),
    ("die-plate-date-stamp.jpg", "Die Plate / Date Stamp"),
    ("desktop-company-seal.jpg", "Desktop / Company Seal"),
    ("pocket-company-seal.jpg", "Pocket / Company Seal"),
]

for fname, label in products:
    make_product_image(fname, label)

make_hero_image("hero-stamp.jpg")
make_og_image("og-default.jpg")
make_logo("logo.png")

print("All placeholder images generated.")
