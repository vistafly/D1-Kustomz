"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SHOP } from "@/lib/shop";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="D1 Kustomz & Restorationz"
            width={52}
            height={52}
            priority
            className="h-12 w-12 object-contain"
          />
          <div className="hidden leading-none sm:block">
            <div className="font-display text-xl uppercase tracking-wider text-text">
              D1 Kustomz
            </div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted">
              & Restorationz
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative font-display text-sm uppercase tracking-[0.2em] text-text transition-colors hover:text-accent"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-accent transition-all duration-200 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={SHOP.phoneHref}
            className="flex items-center gap-2 border border-border bg-surface px-4 py-2 font-display text-xs uppercase tracking-[0.2em] text-text transition-colors hover:border-accent hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            {SHOP.phone}
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-text md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-bg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-display text-base uppercase tracking-[0.2em] text-text hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SHOP.phoneHref}
              className="flex items-center gap-2 py-4 font-display text-base uppercase tracking-[0.2em] text-accent"
            >
              <Phone className="h-4 w-4" />
              {SHOP.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
