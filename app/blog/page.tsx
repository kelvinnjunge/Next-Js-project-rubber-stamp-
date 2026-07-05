import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and tips on rubber stamps, company seals, and document authentication for businesses in Nairobi and across Kenya.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">Blog</span>
      </nav>

      <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">Blog</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-slate">
        Guides on rubber stamps, company seals, and document authentication for businesses in Kenya.
      </p>

      <div className="mt-10 space-y-6">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-xl font-600 text-ink-navy">
              <Link href={`/blog/${post.slug}`} className="hover:text-stamp-red">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-3 inline-block text-sm font-semibold text-stamp-red"
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
