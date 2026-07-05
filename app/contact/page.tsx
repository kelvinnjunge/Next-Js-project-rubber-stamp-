import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import QuoteForm from "@/components/QuoteForm";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Rubberstamp Kenya for rubber stamps and company seals in Nairobi. Call, email, or WhatsApp us, or send a quote request directly from this page.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">Contact</span>
      </nav>

      <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">Contact Us</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-slate">
        We&apos;d love to hear from you. Reach out using the details below, or fill in the form
        and we&apos;ll get back to you with pricing and availability.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-lg font-600 text-ink-navy">Get in touch</h2>
            <address className="mt-4 space-y-3 text-sm text-charcoal not-italic">
              <p>
                <span className="block text-xs uppercase tracking-wide text-slate">Address</span>
                {siteConfig.address.streetAddress}, {siteConfig.address.addressLocality}
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wide text-slate">Phone</span>
                <a href={`tel:${siteConfig.phone}`} className="text-stamp-red">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wide text-slate">Email</span>
                <a href={`mailto:${siteConfig.email}`} className="text-stamp-red">
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wide text-slate">Hours</span>
                Mon–Fri: 8:00 AM – 6:00 PM
                <br />
                Sat: 9:00 AM – 3:00 PM
              </p>
            </address>
            <a
              href={whatsappLink("Hello, I need to know more about your rubber stamps / company seals.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-success px-6 py-3 text-sm font-semibold text-paper hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Rubberstamp Kenya location map"
              src="https://www.google.com/maps?q=Midtown+Plaza+Taveta+Road+Nairobi&output=embed"
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h2 className="font-display text-lg font-700 text-ink-navy">Request a quote</h2>
          <p className="mt-2 text-sm text-slate">Fill in your details and we&apos;ll respond shortly.</p>
          <div className="mt-6">
            <QuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
}
