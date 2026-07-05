import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { validateQuotePayload } from "@/lib/validation";

// Ensure this route always runs dynamically (never statically cached)
export const dynamic = "force-dynamic";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    const { allowed, retryAfterSeconds } = rateLimit(`quote:${ip}`);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute, or message us on WhatsApp." },
        { status: 429, headers: { "Retry-After": String(retryAfterSeconds ?? 60) } }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request format." }, { status: 400 });
    }

    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ error: "Invalid request format." }, { status: 400 });
    }

    const result = validateQuotePayload(body as Record<string, unknown>);

    if (!result.valid || !result.data) {
      return NextResponse.json({ error: result.error || "Invalid submission." }, { status: 400 });
    }

    const { name, phone, email, product, quantity, message } = result.data;

    // --- Delivery step ---
    // Wire this up to your preferred channel: e.g. Resend/SendGrid email,
    // a Google Sheet via Apps Script webhook, or a CRM webhook.
    // Kept provider-agnostic here since no email API key was supplied.
    // Example (Resend):
    //
    // await fetch("https://api.resend.com/emails", {
    //   method: "POST",
    //   headers: {
    //     Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     from: "Rubberstamp Kenya <quotes@rubberstamp.co.ke>",
    //     to: "rubbervent.ke@gmail.com",
    //     subject: `New quote request: ${product}`,
    //     text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProduct: ${product}\nQty: ${quantity}\nMessage: ${message}`,
    //   }),
    // });

    if (process.env.NODE_ENV !== "production") {
      console.log("[quote-request]", { name, phone, email, product, quantity, message });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    // Never leak internal error details to the client
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again or contact us on WhatsApp." },
      { status: 500 }
    );
  }
}

// Reject all other methods explicitly
export async function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405 });
}
