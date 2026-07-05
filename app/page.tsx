import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import StampImpression from "@/components/StampImpression";
import ProductCard from "@/components/ProductCard";
import QuoteForm from "@/components/QuoteForm";
import { products } from "@/lib/products";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Rubber Stamps & Company Seals in Nairobi, Kenya | Best Prices",
  description:
    "Rubber stamp maker in Nairobi, Kenya. Self-inking stamps, date stamps, pocket stamps, heavy-duty stamps, and desktop/pocket company seals at affordable prices. 1-hour express delivery in Nairobi CBD, same-day production, nationwide delivery. Order on WhatsApp today.",
  keywords: [
    "rubber stamps Nairobi",
    "rubber stamps Kenya",
    "company seal Nairobi",
    "company seal Kenya",
    "rubber stamp maker Kenya",
    "rubber stamp price Kenya",
    "company seal price Kenya",
    "self-inking stamps Nairobi",
    "rubber stamp shop Nairobi CBD",
  ],
  alternates: { canonical: "/" },
};

const steps = [
  { title: "Choose your stamp", body: "Pick from self-inking stamps, date stamps, or company seals." },
  { title: "Send your details", body: "WhatsApp or email your text, logo, and ink colour preference." },
  { title: "Approve the design", body: "We send a proof before anything goes into production." },
  { title: "Get it delivered", body: "Same-day production. 1-hour express delivery in select Nairobi areas." },
];

const trustPoints = [
  "Same-day production on all standard orders",
  "1-hour express delivery in selected Nairobi areas",
  "Nationwide delivery across Kenya",
  "Design proof sent for approval before production",
  "Company seals engraved to your exact registration details",
];

export default function HomePage() {
  const featured = products.slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-slate">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
              1-hour express delivery in Nairobi
            </p>
            <h1 className="font-display text-4xl font-700 leading-tight text-ink-navy sm:text-5xl">
              <StampImpression delay={150}>Rubber Stamps</StampImpression>
              <br />
              <StampImpression delay={450}>
                <span className="text-stamp-red">&amp; Company Seals</span>
              </StampImpression>
              <br />
              <span className="text-2xl font-600 text-slate sm:text-3xl">in Nairobi, Kenya</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-slate">
              Trusted rubber stamp maker serving Nairobi and all of Kenya. High-quality
              self-inking stamps and company seals, same-day production, and fast delivery
              countrywide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hello, I'd like to order a rubber stamp / company seal.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-stamp-red px-6 py-3 text-sm font-semibold text-paper hover:bg-stamp-red-dark"
              >
                Order on WhatsApp
              </a>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 rounded-full border border-ink-navy px-6 py-3 text-sm font-semibold text-ink-navy hover:bg-ink-navy hover:text-paper"
              >
                Request a quote
              </a>
            </div>
            <p className="mt-6 text-sm text-slate">
              Popular: Self-Inking Stamps · Company Seals · Custom Logo Stamps · Date Stamps · Pocket Stamps
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="seal-badge absolute -left-4 -top-4 z-10 flex h-20 w-20 items-center justify-center bg-paper text-ink-navy shadow-md sm:h-24 sm:w-24">
              <span className="text-center text-[11px] font-bold leading-tight">
                EST.
                <br />
                NAIROBI
              </span>
            </div>
            <Image
              src="/images/hero-stamp.jpg"
              alt="Custom rubber stamp impression on paper, Nairobi Kenya"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 90vw"
              className="rounded-2xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b border-line bg-paper-dim/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-700 text-ink-navy sm:text-3xl">
            How to Order a Rubber Stamp Online in Kenya
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-line bg-white p-5"
              >
                <span className="seal-badge flex h-9 w-9 items-center justify-center font-display text-sm font-700 text-stamp-red">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-600 text-ink-navy">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm font-medium text-charcoal">
            📲 Need it in 1 hour?{" "}
            <a
              href={whatsappLink("Hello, I need a rubber stamp urgently — is 1-hour delivery available?")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stamp-red underline"
            >
              WhatsApp us now
            </a>
            .
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-700 text-ink-navy sm:text-3xl">
              Our Rubber Stamps &amp; Company Seals
            </h2>
            <div className="flex gap-3 text-sm font-semibold">
              <Link href="/rubber-stamps" className="text-ink-navy hover:text-stamp-red">
                Rubber Stamps →
              </Link>
              <Link href="/company-seals" className="text-ink-navy hover:text-stamp-red">
                Company Seals →
              </Link>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-b border-line bg-ink-navy text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-700 sm:text-3xl">Why Choose Our Rubber Stamps?</h2>
          <p className="mt-3 max-w-2xl text-paper/80">
            Trusted by businesses across Kenya — we provide reliable service, top-quality
            self-inking stamps, and fast, efficient delivery across the country.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-paper/90">
                <svg
                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-success"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4l2.3 2.29 6.3-6.29a1 1 0 011.4 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="quote-form" className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.1fr] md:items-start">
          <div>
            <h2 className="font-display text-2xl font-700 text-ink-navy sm:text-3xl">
              Request a Quote
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
              Tell us what you need and we&apos;ll get back to you with pricing and turnaround time.
              Prefer to chat directly? Use WhatsApp for the fastest response.
            </p>
            <div className="mt-6 space-y-3 text-sm text-charcoal">
              <p>
                <span className="font-semibold">Address:</span> {siteConfig.address.streetAddress},{" "}
                {siteConfig.address.addressLocality}
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                <a href={`tel:${siteConfig.phone}`} className="text-stamp-red">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-stamp-red">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
