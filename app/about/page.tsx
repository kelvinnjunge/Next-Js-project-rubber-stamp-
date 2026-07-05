import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rubberstamp Kenya, a trusted rubber stamp maker and company seal supplier based in Nairobi, serving businesses across Kenya.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">About</span>
      </nav>

      <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">About Rubberstamp Kenya</h1>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-charcoal">
        <p>
          Rubberstamp Kenya is a Nairobi-based rubber stamp maker serving businesses, schools,
          law firms, and institutions across Kenya. We specialise in self-inking rubber stamps
          and company seals, made to order and checked for a clean, professional impression
          before they leave our workshop.
        </p>
        <p>
          We work with limited companies, sole proprietors, NGOs, and government offices —
          producing everything from a simple plain-text stamp for daily office paperwork to a
          fully engraved company seal that matches a business&apos;s certificate of incorporation.
        </p>
        <p>
          Most orders are produced the same day. For customers in selected areas of Nairobi, we
          also offer 1-hour express delivery for urgent orders — because we know that sometimes
          a missing stamp is the only thing standing between you and a signed contract.
        </p>
        <p>
          Every order starts with a conversation on WhatsApp or email: tell us what you need, we
          send a design proof for your approval, and once you&apos;re happy with it, we get to work.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-paper-dim/50 p-6 sm:p-8">
        <h2 className="font-display text-lg font-600 text-ink-navy">Visit or contact us</h2>
        <address className="mt-3 space-y-1.5 text-sm text-charcoal not-italic">
          <p>{siteConfig.address.streetAddress}</p>
          <p>
            {siteConfig.address.addressLocality}, {siteConfig.address.addressCountry}
          </p>
          <p>
            Phone:{" "}
            <a href={`tel:${siteConfig.phone}`} className="text-stamp-red">
              {siteConfig.phoneDisplay}
            </a>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-stamp-red">
              {siteConfig.email}
            </a>
          </p>
        </address>
        <a
          href={whatsappLink("Hello, I'd like to know more about Rubberstamp Kenya.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-stamp-red px-6 py-3 text-sm font-semibold text-paper hover:bg-stamp-red-dark"
        >
          Chat with us on WhatsApp
        </a>
      </div>
    </div>
  );
}
