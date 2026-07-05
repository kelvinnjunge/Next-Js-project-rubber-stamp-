import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ProductJsonLd from "@/components/ProductJsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import QuoteForm from "@/components/QuoteForm";
import { getProductsByCategory, getProductBySlug } from "@/lib/products";
import { whatsappLink } from "@/lib/site-config";

export function generateStaticParams() {
  return getProductsByCategory("company-seals").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.name} – Price ${product.priceLabel} | Nairobi, Kenya`;
  return {
    title,
    description: `${product.excerpt} Order online with fast delivery in Nairobi and across Kenya. Price: ${product.priceLabel}.`,
    keywords: product.keywords,
    alternates: { canonical: `/company-seals/${product.slug}` },
    openGraph: {
      title,
      description: product.excerpt,
      url: `/company-seals/${product.slug}`,
      images: [{ url: product.image }],
    },
  };
}

export default async function CompanySealProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.category !== "company-seals") notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Company Seals", path: "/company-seals" },
          { name: product.name, path: `/company-seals/${product.slug}` },
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/company-seals" className="hover:text-ink-navy">
          Company Seals
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-paper-dim">
          <Image
            src={product.image}
            alt={`${product.name} in Nairobi, Kenya`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <a
            href={whatsappLink(`Hello, I'd like to order: ${product.name} (${product.priceLabel}).`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            title="Order on WhatsApp"
            className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-success shadow-lg transition-transform hover:scale-110 focus-visible:scale-110"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M17.6 14.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-1.76-.88-2.91-1.57-4.06-3.56-.31-.53.31-.49.88-1.63.1-.2.05-.37-.05-.52-.1-.15-.6-1.45-.82-1.99-.22-.53-.44-.46-.6-.47-.16-.01-.34-.01-.52-.01-.18 0-.47.07-.72.34-.25.27-.97.95-.97 2.3 0 1.36.99 2.67 1.13 2.86.14.18 1.86 2.83 4.51 3.86 2.18.85 2.62.68 3.1.64.48-.05 1.55-.63 1.77-1.24.22-.6.22-1.12.15-1.24-.07-.12-.27-.19-.57-.34z"
                fill="white"
              />
              <path
                d="M12 2C6.477 2 2 6.477 2 12c0 1.86.504 3.6 1.382 5.094L2 22l5.094-1.382A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.13c-1.62 0-3.13-.43-4.44-1.18l-.32-.19-3.3.89.89-3.22-.21-.33A8.13 8.13 0 013.87 12c0-4.48 3.65-8.13 8.13-8.13S20.13 7.52 20.13 12 16.48 20.13 12 20.13z"
                fill="white"
              />
            </svg>
          </a>
        </div>

        <div>
          <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">{product.name}</h1>
          <p className="mt-3 font-display text-2xl font-700 text-stamp-red">{product.priceLabel}</p>
          <p className="mt-4 text-base leading-relaxed text-slate">{product.excerpt}</p>

          <ul className="mt-6 space-y-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-charcoal">
                <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4l2.3 2.29 6.3-6.29a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Hello, I'd like to order: ${product.name} (${product.priceLabel}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-stamp-red px-6 py-3 text-sm font-semibold text-paper hover:bg-stamp-red-dark"
            >
              Order on WhatsApp
            </a>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-full border border-ink-navy px-6 py-3 text-sm font-semibold text-ink-navy hover:bg-ink-navy hover:text-paper"
            >
              Request a quote
            </a>
          </div>

          <p className="mt-6 text-xs uppercase tracking-wide text-slate">Ideal for</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.idealFor.map((tag) => (
              <span key={tag} className="rounded-full border border-line bg-paper-dim px-3 py-1 text-xs text-charcoal">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-2xl font-700 text-ink-navy">About this seal</h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal">
          {product.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {product.faq.length > 0 && (
        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-700 text-ink-navy">Frequently asked questions</h2>
          <div className="mt-4 space-y-5">
            {product.faq.map((item) => (
              <div key={item.question} className="rounded-xl border border-line bg-white p-5">
                <h3 className="font-display text-base font-600 text-ink-navy">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="quote" className="mt-14 max-w-2xl rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-700 text-ink-navy">Request a quote for this seal</h2>
        <p className="mt-2 text-sm text-slate">
          Send your company registration details and we&apos;ll confirm pricing and turnaround time.
        </p>
        <div className="mt-6">
          <QuoteForm presetProduct={product.name} />
        </div>
      </section>
    </div>
  );
}
