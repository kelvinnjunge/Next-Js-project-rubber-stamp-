/**
 * Validation and sanitization helpers for the quote form.
 * Defense in depth: even though React escapes output by default,
 * we still strip control characters and cap lengths server-side
 * so stored/forwarded data (email, logs, future DB) can't be abused.
 */

export interface QuotePayload {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
  company_website: string; // honeypot
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
  data?: {
    name: string;
    phone: string;
    email: string;
    product: string;
    quantity: string;
    message: string;
  };
}

const MAX_LENGTHS = {
  name: 120,
  phone: 20,
  email: 160,
  product: 80,
  quantity: 20,
  message: 1000,
} as const;

// Strip control characters (incl. newline injection attempts in headers
// if this is ever piped into an email "Subject" or similar field).
function stripControlChars(value: string): string {
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return stripControlChars(value).trim().slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts Kenyan formats: 07XXXXXXXX, 01XXXXXXXX, +254XXXXXXXXX, 254XXXXXXXXX
const PHONE_RE = /^(\+?254|0)?[17]\d{8}$/;

export function validateQuotePayload(payload: Partial<QuotePayload>): ValidationResult {
  // Honeypot check — if filled, silently treat as invalid (bot)
  const honeypot = clean(payload.company_website, 200);
  if (honeypot.length > 0) {
    return { valid: false, error: "Submission rejected." };
  }

  const name = clean(payload.name, MAX_LENGTHS.name);
  const phoneRaw = clean(payload.phone, MAX_LENGTHS.phone);
  const phone = phoneRaw.replace(/[\s-]/g, "");
  const email = clean(payload.email, MAX_LENGTHS.email);
  const product = clean(payload.product, MAX_LENGTHS.product);
  const quantity = clean(payload.quantity, MAX_LENGTHS.quantity);
  const message = clean(payload.message, MAX_LENGTHS.message);

  if (name.length < 2) {
    return { valid: false, error: "Please enter your full name." };
  }

  if (!PHONE_RE.test(phone)) {
    return { valid: false, error: "Please enter a valid Kenyan phone number." };
  }

  if (email.length > 0 && !EMAIL_RE.test(email)) {
    return { valid: false, error: "Please enter a valid email address, or leave it blank." };
  }

  if (product.length < 2) {
    return { valid: false, error: "Please select what you need a quote for." };
  }

  return {
    valid: true,
    data: { name, phone, email, product, quantity, message },
  };
}
