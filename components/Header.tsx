"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { whatsappLink } from "@/lib/site-config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rubber-stamps", label: "Rubber Stamps" },
  { href: "/company-seals", label: "Company Seals" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg font-700 text-ink-navy"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.svg"
            alt="Rubberstamp Kenya logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9"
          />
          <span className="leading-tight">
            Rubberstamp <span className="text-stamp-red">Kenya</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-stamp-red"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappLink("Hello, I'd like to order a rubber stamp / company seal.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-stamp-red px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-stamp-red-dark"
          >
            WhatsApp Us
          </a>
        </div>

        <button
          type="button"
          className="flex items-center justify-center rounded-md p-2 text-ink-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper px-4 pb-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-2 py-2.5 text-sm font-medium text-charcoal hover:bg-paper-dim"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={whatsappLink("Hello, I'd like to order a rubber stamp / company seal.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-stamp-red px-5 py-2.5 text-center text-sm font-semibold text-paper"
              >
                WhatsApp Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
