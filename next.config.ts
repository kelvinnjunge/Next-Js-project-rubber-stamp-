import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy is intentionally specific rather than wide-open.
 * - 'self' covers our own JS/CSS/fonts.
 * - 'unsafe-inline' is required for the Next.js inline JSON-LD <script>
 *   tags used for SEO structured data. If you remove the JSON-LD blocks,
 *   you can tighten this further with nonces.
 * - In development only, 'unsafe-eval' and a 'ws:'/'wss:' connect-src are
 *   added because Next.js/React dev mode (and Turbopack's hot-reload
 *   websocket) require them for debugging features and live reload. These
 *   are NEVER added in production builds — production stays fully locked
 *   down with no 'unsafe-eval'.
 */
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""};
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  font-src 'self' data:;
  connect-src 'self'${isDev ? " ws: wss:" : ""};
  frame-src https://www.google.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'self';
  ${isDev ? "" : "upgrade-insecure-requests;"}
`.replace(/\s{2,}/g, " ").trim();

const securityHeaders = [
  { key: "Content-Security-Policy", value: ContentSecurityPolicy },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // HSTS forces HTTPS for all future visits — only safe to send once the
  // site is actually served over HTTPS in production. Sending it in dev
  // (plain http://localhost) would tell browsers to force-upgrade
  // localhost to https, breaking local development.
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
      ]),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // hide "X-Powered-By: Next.js" fingerprinting header

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      // Preserve old WordPress URL structure for SEO equity if this domain
      // takes over from the existing WordPress site. Update/extend this
      // list with any other indexed WordPress URLs before going live —
      // check Google Search Console's existing indexed pages first.
      { source: "/stamp-nairobi/rubberstamp", destination: "/rubber-stamps", permanent: true },
      { source: "/stamp-nairobi/company-seal", destination: "/company-seals", permanent: true },
      { source: "/stamps-kenya/plain-text-stamp", destination: "/rubber-stamps/plain-text-rubber-stamp", permanent: true },
      { source: "/stamps-kenya/dater-stamp", destination: "/rubber-stamps/self-inking-dater-stamp", permanent: true },
      { source: "/stamps-kenya/heavy-duty-stamp", destination: "/rubber-stamps/heavy-duty-stamp", permanent: true },
      { source: "/stamps-kenya/time-dater-stamp", destination: "/rubber-stamps/time-and-dater-stamp", permanent: true },
      { source: "/stamps-kenya/pocket-rubber-stamp", destination: "/rubber-stamps/pocket-rubber-stamp", permanent: true },
      { source: "/stamps-kenya/die-plate-date-stamp", destination: "/rubber-stamps/custom-die-plate-date-stamp", permanent: true },
      { source: "/stamps-kenya/desktop-seal", destination: "/company-seals/desktop-company-seal", permanent: true },
      { source: "/stamps-kenya/pocket-seal", destination: "/company-seals/pocket-company-seal", permanent: true },
      { source: "/stamps-blogpost", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
