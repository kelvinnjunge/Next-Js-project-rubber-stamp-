import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/products";
import { whatsappLink } from "@/lib/site-config";

const category = getCategoryBySlug("company-seals")!;

export const metadata: Metadata = {
  title: category.title,
  description: category.metaDescription,
  keywords: category.keywords,
  alternates: { canonical: "/company-seals" },
  openGraph: {
    title: category.title,
    description: category.metaDescription,
    url: "/company-seals",
  },
};

export default function CompanySealsPage() {
  const items = getProductsByCategory("company-seals");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Company Seals", path: "/company-seals" },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">Company Seals</span>
      </nav>

      <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">{category.title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">{category.intro}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-paper-dim/50 p-6 text-center sm:p-8">
        <h2 className="font-display text-xl font-600 text-ink-navy">
          Need a company seal matching your registration?
        </h2>
        <p className="mt-2 text-sm text-slate">
          Send us your certificate of incorporation details on WhatsApp and we&apos;ll prepare a proof
          for your approval.
        </p>
        <a
          href={whatsappLink("Hello, I'd like to order a company seal for my registered company.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-stamp-red px-6 py-3 text-sm font-semibold text-paper hover:bg-stamp-red-dark"
        >
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
