import Link from "next/link";
import { whatsappLink } from "@/lib/site-config";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="seal-badge flex h-20 w-20 items-center justify-center text-stamp-red">
        <span className="font-display text-2xl font-700">404</span>
      </span>
      <h1 className="mt-6 font-display text-2xl font-700 text-ink-navy sm:text-3xl">
        This page couldn&apos;t be found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
        The page you&apos;re looking for may have moved or doesn&apos;t exist. Try the links
        below, or head back to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-ink-navy px-6 py-3 text-sm font-semibold text-paper hover:bg-ink-navy-dark"
        >
          Back to homepage
        </Link>
        <a
          href={whatsappLink("Hello, I was looking for a product on your site and couldn't find it.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink-navy px-6 py-3 text-sm font-semibold text-ink-navy hover:bg-ink-navy hover:text-paper"
        >
          Ask us on WhatsApp
        </a>
      </div>
    </div>
  );
}
