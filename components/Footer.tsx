import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { categories, products } from "@/lib/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink-navy text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo.svg"
              alt="Rubberstamp Kenya logo"
              width={34}
              height={34}
              className="h-8 w-8 rounded-full bg-paper/95 p-0.5"
            />
            <p className="font-display text-lg font-700">
              Rubberstamp <span className="text-stamp-red">Kenya</span>
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-paper/75">
            {siteConfig.shortDescription}
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-600 uppercase tracking-wide text-paper/60">
            Rubber Stamps
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {products
              .filter((p) => p.category === "rubber-stamps")
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/rubber-stamps/${p.slug}`} className="text-paper/80 hover:text-paper">
                    {p.shortName}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-600 uppercase tracking-wide text-paper/60">
            Company Seals
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {products
              .filter((p) => p.category === "company-seals")
              .map((p) => (
                <li key={p.slug}>
                  <Link href={`/company-seals/${p.slug}`} className="text-paper/80 hover:text-paper">
                    {p.shortName}
                  </Link>
                </li>
              ))}
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="text-paper/80 hover:text-paper">
                  All {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-600 uppercase tracking-wide text-paper/60">
            Contact
          </h2>
          <address className="mt-3 space-y-2 text-sm text-paper/80 not-italic">
            <p>{siteConfig.address.streetAddress}</p>
            <p>
              {siteConfig.address.addressLocality}, {siteConfig.address.addressCountry}
            </p>
            <p>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-paper">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-paper">
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="perforated-divider opacity-20" aria-hidden />

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-paper/60 sm:flex-row sm:px-6">
        <p>© {year} {siteConfig.legalName}. All rights reserved.</p>
        <p>Serving Nairobi & all of Kenya.</p>
      </div>
    </footer>
  );
}
