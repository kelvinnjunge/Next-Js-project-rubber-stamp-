# Deployment Guide

The recommended path is **Vercel** — it's built by the team that builds Next.js, has a
generous free tier that easily covers a small business site, handles HTTPS automatically,
and deploys are essentially one click once connected to your code repository.

## Option A: Deploy to Vercel (recommended)

### 1. Push this project to GitHub

If you don't already have a GitHub account, create one for free at github.com.

```bash
cd rubberstamp-nextjs
git init
git add .
git commit -m "Initial commit: Next.js rebuild"
```

Create a new repository on GitHub (e.g. `rubberstamp-kenya-website`), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/rubberstamp-kenya-website.git
git branch -M main
git push -u origin main
```

### 2. Import the project into Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (you can sign up directly with your
   GitHub account, which is the easiest option).
2. Click **Add New → Project**.
3. Select your `rubberstamp-kenya-website` repository.
4. Vercel auto-detects Next.js — leave the default build settings as-is.
5. If you set up email delivery for the quote form, add `RESEND_API_KEY` (and any other
   variables from `.env.example`) under **Environment Variables** before deploying.
6. Click **Deploy**. Your site will be live at a `*.vercel.app` URL within about a minute.

### 3. Point your existing domain (rubberstamp.co.ke) at Vercel

1. In your Vercel project, go to **Settings → Domains** and add `rubberstamp.co.ke` (and
   `www.rubberstamp.co.ke` if you use it).
2. Vercel will show you DNS records to add. Typically:
   - An `A` record for the root domain pointing to Vercel's IP, **or**
   - A `CNAME` record if using a subdomain like `www`
3. Log in to wherever your domain is currently registered/managed (this is likely the same
   place your current WordPress hosting is, or a separate registrar like Truehost,
   Safaricom, Kenya Web Experts, etc. — check your domain purchase records if unsure).
4. Add the DNS records Vercel showed you. DNS changes can take anywhere from a few minutes
   to 24 hours to fully propagate.
5. Vercel automatically issues a free SSL certificate once DNS is pointed correctly — no
   action needed from you.

### Important: don't delete the old WordPress site immediately

Keep the old WordPress hosting/site running (just not pointed to by DNS anymore) for a
couple of weeks after switching, in case you need to double-check old content, email
configuration (if your business email is hosted alongside the website), or anything else
tied to that hosting account. Once you're confident everything has migrated cleanly,
cancel the old hosting.

**If your business email (e.g. `rubbervent.ke@gmail.com` or a custom domain email) is tied
to the same hosting/DNS as the website,** be careful with DNS changes — moving the website
DNS records should NOT touch your email's MX records. Check with your current host if
unsure before changing anything.

---

## Option B: Self-hosted (VPS / your own server)

If you'd rather run this on your own server (e.g. a Kenyan VPS provider) instead of Vercel:

```bash
npm install
npm run build
npm run start
```

This starts a Node.js server on port 3000. You'll then need:

- A process manager like **PM2** to keep it running and auto-restart on crash/reboot:
  ```bash
  npm install -g pm2
  pm2 start npm --name "rubberstamp" -- start
  pm2 save
  pm2 startup
  ```
- A reverse proxy (e.g. **Nginx**) in front of it to handle HTTPS termination and forward
  requests to port 3000.
- A free SSL certificate via **Let's Encrypt** (`certbot`).

This option requires more ongoing maintenance (security patches on the server OS itself,
monitoring uptime, etc.) — Option A is recommended unless you have a specific reason to
self-host.

---

## After going live

1. **Test the quote form end-to-end** with a real submission to confirm it's reaching you
   (email, or check your hosting logs if email isn't wired up yet).
2. **Test the WhatsApp buttons** on mobile to confirm they open WhatsApp correctly with your
   number.
3. **Submit your sitemap** to Google Search Console: `https://rubberstamp.co.ke/sitemap.xml`
4. **Run a quick Lighthouse/PageSpeed check** at [pagespeed.web.dev](https://pagespeed.web.dev)
   to confirm real-world performance once images are replaced with real photos (placeholder
   images are small, so real photos — once added — should be compressed/optimized; `next/image`
   handles most of this automatically, but very large source files should still be resized
   before upload).
5. **Replace placeholder images** — see `PLACEHOLDER_IMAGES.md`.
