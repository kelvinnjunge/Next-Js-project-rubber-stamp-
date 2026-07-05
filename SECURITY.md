# Security

This document explains what's protected, how, and what you still need to do operationally
(hosting/account security is outside what code can fix).

## Why this matters more after moving off WordPress

WordPress sites are the single most-attacked CMS on the internet, mainly because of three
things: a huge, frequently-vulnerable plugin ecosystem, a predictable admin login at
`/wp-login.php`, and the XML-RPC endpoint that's regularly abused for brute-force and DDoS
amplification. Moving to Next.js removes all three attack surfaces entirely — there is no
plugin ecosystem, no `wp-admin`, and no XML-RPC. This is a structural security upgrade, not
just a performance one.

## What's implemented in this codebase

### 1. HTTP security headers (`next.config.ts`)

Applied to every response:

| Header | Purpose |
|---|---|
| `Content-Security-Policy` | Restricts what scripts/styles/frames can load, blocking most XSS and clickjacking-via-script vectors |
| `X-Frame-Options: SAMEORIGIN` | Prevents the site being embedded in a malicious iframe (clickjacking) |
| `X-Content-Type-Options: nosniff` | Stops browsers from MIME-sniffing responses into executing as something they're not |
| `Strict-Transport-Security` | Forces HTTPS for all future visits once first loaded over HTTPS, including subdomains |
| `Referrer-Policy: strict-origin-when-cross-origin` | Limits how much of your URL is leaked to external sites via the Referer header |
| `Permissions-Policy` | Explicitly disables camera/microphone/geolocation access, which this site never needs |
| *(no)* `X-Powered-By` | Removed deliberately — don't advertise "this is Next.js + version X" to automated scanners |

### 2. Old WordPress attack-surface paths return 404 (`proxy.ts`)

`/wp-admin`, `/wp-login.php`, `/wp-content`, `/wp-includes`, `/xmlrpc.php`, `/.env`,
`/.git` are explicitly intercepted and return a bare 404 before any page rendering happens.
These paths don't exist on this stack anyway, but automated scanners probe them
constantly — this stops those requests cheaply at the edge.

### 3. Quote form hardening

The "Request a Quote" form (`components/QuoteForm.tsx` → `app/api/quote/route.ts`) has
several independent layers:

- **Honeypot field:** an invisible field real users never see or fill in. If it's filled,
  the submission is silently rejected — this catches the majority of automated form bots
  with zero friction for real users.
- **Server-side validation** (`lib/validation.ts`): every field is re-validated on the
  server (never trust client-side validation alone). Name length, Kenyan phone number
  format, email format if provided, and product selection are all checked. Control
  characters are stripped from every field.
- **Length caps:** every field has a hard maximum length, so the API can't be used to
  store/forward arbitrarily large payloads.
- **Rate limiting** (`lib/rate-limit.ts`): max 5 submissions per IP per minute. Returns
  HTTP 429 with a `Retry-After` header once exceeded.
- **Method restriction:** the API route only accepts `POST`; `GET` and others return 405.
- **No internal error leakage:** any unexpected server error returns a generic message to
  the client; details are only logged server-side (and only in development mode).
- **robots.txt disallows `/api/`** so the endpoint isn't crawled or indexed.

### 4. Dependency & supply chain

- No unnecessary third-party scripts are loaded. There's no Google Fonts runtime request
  (fonts are self-hosted), no analytics script bundled by default, and no CDN dependency
  beyond what's explicitly added.
- `package-lock.json` is committed — always install with `npm ci` in CI/production to get
  exact, locked dependency versions rather than potentially-drifted ones.

## What's NOT covered by code (you still need to handle these)

- **Hosting account security:** use a strong, unique password and 2FA on your Vercel/hosting
  account, domain registrar, and email account. Most real-world breaches of small business
  sites happen through compromised hosting/registrar accounts, not code vulnerabilities.
- **DNS security:** enable registrar lock on your domain to prevent unauthorized transfers.
- **TLS/SSL certificate:** if you deploy to Vercel (recommended), HTTPS certificates are
  automatic and free. If self-hosting, ensure you have a valid certificate (Let's Encrypt is
  free) and that HTTP requests redirect to HTTPS.
- **Backups:** since there's no database (content lives in code files), your main backup is
  your Git repository history. Keep it on GitHub/GitLab, not only on a single laptop.
- **If you later add a database or CMS:** re-evaluate this document, since a database
  introduces new categories of risk (SQL injection, auth, etc.) not covered here because
  this build doesn't currently have one.

## If you discover a vulnerability

Since this is your own private business site rather than a public open-source project,
there's no formal disclosure process needed — just fix it directly in the codebase. If
you're not sure how, it's worth a quick paid review from a developer before launch,
especially once you add the email integration (any time you handle a third-party API key,
double check it's only ever read from an environment variable and never committed to Git).
