import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink-navy">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-ink-navy">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-charcoal">{post.title}</span>
      </nav>

      <h1 className="font-display text-3xl font-700 text-ink-navy sm:text-4xl">{post.title}</h1>
      <p className="mt-2 text-sm text-slate">
        Published {new Date(post.publishedAt).toLocaleDateString("en-KE", { year: "numeric", month: "long", day: "numeric" })}
      </p>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-line bg-paper-dim/50 p-6 text-center sm:p-8">
        <h2 className="font-display text-lg font-600 text-ink-navy">Need a rubber stamp or company seal?</h2>
        <a
          href={whatsappLink("Hello, I read your blog post and would like to order a stamp/seal.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-stamp-red px-6 py-3 text-sm font-semibold text-paper hover:bg-stamp-red-dark"
        >
          Chat with us on WhatsApp
        </a>
      </div>
    </article>
  );
}
