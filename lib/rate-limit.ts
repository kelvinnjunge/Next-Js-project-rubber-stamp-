/**
 * Lightweight in-memory rate limiter, keyed by IP.
 *
 * NOTE: this resets on server restart and does not share state across
 * multiple server instances. That's fine for a single-instance deployment
 * (e.g. one Vercel/VPS deployment of this size). If you scale to multiple
 * instances behind a load balancer, replace this with a shared store like
 * Upstash Redis or Vercel KV — the interface below is intentionally tiny
 * so swapping the implementation later is a one-file change.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 60_000; // 1 minute window
const MAX_REQUESTS = 5; // max submissions per IP per window

export function rateLimit(key: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }

  bucket.count += 1;
  return { allowed: true };
}

// Periodically clean up stale buckets so the Map doesn't grow unbounded
// on long-running server processes.
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets.entries()) {
      if (now > bucket.resetAt) buckets.delete(key);
    }
  }, WINDOW_MS * 5);
}
