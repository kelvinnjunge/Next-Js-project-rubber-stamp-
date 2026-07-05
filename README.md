# Rubberstamp Kenya — Next.js Website

A fast, secure, SEO-optimized rebuild of [rubberstamp.co.ke](https://rubberstamp.co.ke) — migrated from WordPress to Next.js.

Built for: rubber stamps and company seals in Nairobi & Kenya.

---

## What's in this project

- **Next.js 16** (App Router, Turbopack, React 19) — fast, modern, statically-generated pages
- **Tailwind CSS v4** — utility-first styling, small CSS footprint
- **TypeScript** throughout
- Full product catalog (8 products across 2 categories), each with its own SEO-optimized page
- WhatsApp-first ordering flow (matches how the original business actually takes orders)
- A "Request a Quote" form with server-side validation, spam protection, and rate limiting
- Blog scaffold with 3 starter posts targeting long-tail keywords
- Full technical SEO: metadata, sitemap.xml, robots.txt, JSON-LD structured data, canonical URLs, Open Graph
- Security headers, bot-probe blocking, input sanitization (see [SECURITY.md](./SECURITY.md))
- Self-hosted fonts (no third-party font requests at runtime)

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# Open http://localhost:3000
```

To build for production:

```bash
npm run build
npm run start
```

---

## Project structure

```
app/
  page.tsx                      → Homepage
  rubber-stamps/page.tsx        → Rubber stamps category page
  rubber-stamps/[slug]/page.tsx → Individual rubber stamp product pages
  company-seals/page.tsx        → Company seals category page
  company-seals/[slug]/page.tsx → Individual company seal product pages
  about/page.tsx                → About page
  contact/page.tsx               → Contact page + quote form
  blog/page.tsx                  → Blog index
  blog/[slug]/page.tsx           → Individual blog posts
  api/quote/route.ts             → Quote form submission endpoint
  sitemap.ts                     → Auto-generated sitemap.xml
  robots.ts                      → Auto-generated robots.txt
  layout.tsx                     → Root layout, fonts, global metadata
  globals.css                    → Design tokens & global styles

components/                      → Reusable UI components
lib/
  site-config.ts                 → Business info (name, phone, address) — single source of truth
  products.ts                    → Product catalog data
  blog.ts                        → Blog post data
  validation.ts                  → Form input validation/sanitization
  rate-limit.ts                  → API rate limiting

proxy.ts                         → Blocks old WordPress attack-surface paths (wp-admin, etc.)
next.config.ts                   → Security headers + old-URL redirects
fonts/                           → Self-hosted font files (Inter, Space Grotesk)
public/images/                   → Product images (currently placeholders — see below)
```

---

## ⚠️ Before going live: replace placeholder images

All product photos, the hero image, the logo, and the Open Graph image are currently
**generated placeholders** (clean, on-brand, but clearly not real photos). Find them in
`public/images/`. Replace each file with a real photo of the same name and the site will
pick them up automatically — no code changes needed. See `PLACEHOLDER_IMAGES.md` for the
full list and recommended dimensions.

---

## Editing content

You don't need to touch page templates to update business info or products.

- **Business name, phone, email, address, hours** → edit `lib/site-config.ts`
- **Products, prices, descriptions, FAQs** → edit `lib/products.ts`
- **Blog posts** → edit `lib/blog.ts`

Changing a phone number in `site-config.ts` updates it everywhere: header, footer, WhatsApp
links, contact page, and structured data — there's no second place to update.

---

## Connecting the quote form to email

Right now, quote form submissions are validated and accepted, but not yet emailed anywhere
(no email provider was configured). To wire this up:

1. Sign up at [resend.com](https://resend.com) (or any transactional email provider) and get an API key.
2. Add it to a `.env.local` file (copy `.env.example` first):
   ```
   RESEND_API_KEY=your_key_here
   ```
3. In `app/api/quote/route.ts`, uncomment the example `fetch` call to Resend and update the
   `to` address to where you want quote requests delivered.

Until this is wired up, treat WhatsApp as the primary channel — every page already pushes
visitors there as the fastest option.

---

## SEO — what's already done

- **Real logo:** a custom-designed seal/stamp logo (`public/images/logo.svg`) is used across
  the header, footer, browser favicon, and social share image — not a placeholder.
- **Keyword targeting, expanded and research-backed:** every page title, meta description,
  and `keywords` tag targets real search terms people use in Kenya for this category —
  not just "rubber stamps Nairobi," but price-intent terms ("rubber stamp price Kenya,"
  "company seal price Kenya"), shape/format terms ("round," "oval," "pocket," "desktop"),
  and profession-specific terms ("advocate stamp Kenya," "commissioner for oaths stamp,"
  "notary stamp Kenya"). The full keyword list lives in `lib/site-config.ts`, with
  page-specific subsets in `lib/products.ts` and `lib/blog.ts`.
- **5 blog posts**, including a full rubber stamp/company seal pricing guide and a dedicated
  post for advocates/commissioners for oaths — both targeting keyword gaps competitors don't
  cover well.
- **Structured data (JSON-LD):** LocalBusiness (sitewide), Product + FAQPage (product
  pages), BreadcrumbList (all pages), Article (blog posts). This is what allows Google to
  show rich results — star ratings, FAQs, breadcrumbs — directly in search.
- **Sitemap & robots.txt:** auto-generated from your actual product/blog data, so they're
  always in sync. Submit `https://rubberstamp.co.ke/sitemap.xml` to Google Search Console
  after launch.
- **301/308 redirects from old WordPress URLs:** if Google has already indexed pages like
  `/stamps-kenya/desktop-seal`, those redirect permanently to the new URL structure instead
  of 404ing — this preserves existing ranking signals.
- **Performance:** pages are statically generated at build time wherever possible (you'll
  see `○` and `●` next to routes in the build output), images are lazy-loaded and served in
  modern formats (AVIF/WebP) automatically by `next/image`, and fonts are self-hosted to
  avoid a render-blocking third-party request.

### What you should still do after launch

1. **Verify ownership in Google Search Console** and submit the sitemap.
2. **Set up Google Business Profile** for "Rubberstamp Kenya" if not already done — for a
   local business like this, the Business Profile listing matters as much as the website
   for "near me" searches.
3. **Replace placeholder images** with real photos (see above) — Google Image Search and
   click-through rates both benefit from real product photography.
4. **Get a few genuine Google reviews** — local search ranking weighs review count/quality
   heavily for queries like "rubber stamp shop near me."
5. **Build a few backlinks** — e.g. a listing on Kenyan business directories, a mention from
   a client's website, or local business associations.

---

## Security

See [SECURITY.md](./SECURITY.md) for full details. Summary: security headers (CSP, HSTS,
X-Frame-Options, etc.), input validation and sanitization on the quote form, honeypot +
rate limiting against spam/bots, no exposed framework fingerprinting, and old WordPress
attack-surface paths (`wp-admin`, `xmlrpc.php`, etc.) return 404 immediately since they no
longer exist on this stack.

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions for deploying to Vercel
(recommended, free tier available, built by the Next.js team) and pointing your existing
`rubberstamp.co.ke` domain at it.
