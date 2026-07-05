import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * This site is no longer WordPress, so none of these paths exist —
 * but automated scanners probe them constantly looking for old
 * vulnerabilities (wp-login brute force, xmlrpc amplification, etc).
 * Returning an immediate 404 here is cheap and avoids these requests
 * reaching page rendering at all.
 *
 * Renamed from middleware.ts to proxy.ts per the Next.js 16 file
 * convention (middleware.ts is deprecated in favor of proxy.ts).
 */
const BLOCKED_PATH_PATTERNS = [
  /^\/wp-admin/i,
  /^\/wp-login\.php/i,
  /^\/wp-content/i,
  /^\/wp-includes/i,
  /^\/xmlrpc\.php/i,
  /^\/\.env/i,
  /^\/\.git/i,
];

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname))) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/wp-admin/:path*", "/wp-login.php", "/wp-content/:path*", "/wp-includes/:path*", "/xmlrpc.php", "/.env", "/.git/:path*"],
};
