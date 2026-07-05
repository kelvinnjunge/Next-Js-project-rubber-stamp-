# Placeholder Images — Replace Before Launch

Every product/hero image below is currently a generated placeholder (clean, on-brand, clearly
labeled "Placeholder image"). The site will work and look fine with them, but for a real
launch you should replace each with an actual product photo. **Keep the exact same filename**
and the site picks up the new image automatically — no code changes required.

All files live in `public/images/`.

| Filename | Used for | Recommended size |
|---|---|---|
| `plain-text-stamp.jpg` | Plain Text Rubber Stamp product page + cards | 1000×1000px (square), JPG, <300KB |
| `dater-stamp.jpg` | Self-Inking Dater Stamp | 1000×1000px (square), JPG, <300KB |
| `heavy-duty-stamp.jpg` | Heavy-Duty Stamp | 1000×1000px (square), JPG, <300KB |
| `time-dater-stamp.jpg` | Time & Dater Stamp | 1000×1000px (square), JPG, <300KB |
| `pocket-rubber-stamp.jpg` | Pocket Rubber Stamp | 1000×1000px (square), JPG, <300KB |
| `die-plate-date-stamp.jpg` | Custom Die Plate Date Stamp | 1000×1000px (square), JPG, <300KB |
| `desktop-company-seal.jpg` | Desktop Company Seal | 1000×1000px (square), JPG, <300KB |
| `pocket-company-seal.jpg` | Pocket Company Seal | 1000×1000px (square), JPG, <300KB |
| `hero-stamp.jpg` | Homepage hero image | 1200×1200px (square), JPG, <400KB |

## ✅ Logo — already done, no action needed

The logo (`logo.svg`, with `logo.png`, `favicon.ico`, and `apple-touch-icon.png` generated
from it) is a real, finished design — a circular seal badge with an "RK" monogram, a
perforated stamp-edge ring, and "KENYA" arced along the top, in the site's navy/red palette.
It's used in the header, footer, browser tab favicon, and the social share preview image. You
don't need to replace this — only swap it if you want a different design direction or already
have professional brand guidelines from elsewhere.

If you do want to update it: edit `public/images/logo.svg` directly (it's plain text/XML, easy
to tweak colours or the monogram), then regenerate the derivative files:

```bash
pip install cairosvg --break-system-packages
python3 -c "
import cairosvg
cairosvg.svg2png(url='public/images/logo.svg', write_to='public/images/logo.png', output_width=512, output_height=512)
cairosvg.svg2png(url='public/images/logo.svg', write_to='public/apple-touch-icon.png', output_width=180, output_height=180)
"
```

## The Open Graph image

`og-default.jpg` (1200×630px) is what shows up as the preview thumbnail when someone shares
your website link on WhatsApp, Facebook, or Twitter/X. It's already built using the real logo
plus the site's tagline — no action needed unless you want a different layout.

## Tips for good product photos

- **Square crop, consistent background.** A plain white or light paper background (matches
  the site's paper tone) keeps the catalog looking cohesive.
- **Show the actual ink impression**, not just the stamp itself, for at least one photo per
  product — this is what customers are actually buying the result of.
- **Natural or soft studio lighting** — avoid harsh flash that washes out detail on the
  stamp's rubber die.
- **Compress before uploading.** Tools like [squoosh.app](https://squoosh.app) (free, no
  signup) can shrink a photo to well under 300KB without visible quality loss. `next/image`
  will further optimize and serve modern formats (AVIF/WebP) automatically, but starting
  from a reasonably-sized source file helps build times and storage.

