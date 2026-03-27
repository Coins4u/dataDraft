"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/#tiers", label: "Tiers" },
  { href: "/#integrity", label: "Standards" },
  { href: "/#results", label: "Results" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-300/15 bg-slate-950/65 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3 md:px-10">
        <Link href="/" className="font-heading text-base font-semibold text-white">
          DataDraft <span className="text-sky-300">Solutions</span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="transition hover:text-sky-200">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#tiers"
          className="hidden rounded-lg border border-sky-300/45 bg-sky-300/15 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-300/80 hover:bg-sky-300/25 md:inline-flex"
        >
          Get Started
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-slate-200 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          Menu
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-3 text-sm text-slate-300">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block transition hover:text-sky-200"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#tiers"
                className="mt-1 inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-4 py-2 font-medium text-sky-100 transition hover:border-sky-300/80 hover:bg-sky-300/25"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
