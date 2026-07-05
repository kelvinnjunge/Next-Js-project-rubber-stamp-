import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { whatsappLink } from "@/lib/site-config";

export default function ProductCard({ product }: { product: Product }) {
  const href = `/${product.category}/${product.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg">
      <div className="relative block aspect-square overflow-hidden bg-paper-dim">
        <Link href={href} className="absolute inset-0 z-0">
          <Image
            src={product.image}
            alt={`${product.name} – buy in Nairobi, Kenya`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <span
          aria-hidden
          className="seal-badge pointer-events-none absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-paper/90 text-ink-navy text-[10px] font-bold"
        >
          KSh
        </span>
        <a
          href={whatsappLink(`Hello, I'd like to order: ${product.name} (${product.priceLabel}).`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${product.name} on WhatsApp`}
          title="Order on WhatsApp"
          className="absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-success shadow-md transition-transform hover:scale-110 focus-visible:scale-110"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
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
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-600 text-ink-navy">
          <Link href={href} className="hover:text-stamp-red">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{product.excerpt}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-base font-700 text-stamp-red">{product.priceLabel}</span>
          <Link
            href={href}
            className="rounded-full border border-ink-navy px-4 py-1.5 text-xs font-semibold text-ink-navy transition-colors hover:bg-ink-navy hover:text-paper"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
