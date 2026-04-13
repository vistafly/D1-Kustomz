import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { SHOP } from "@/lib/shop";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="D1 Kustomz"
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
              <div>
                <div className="font-display text-2xl uppercase tracking-wider text-text">
                  D1 Kustomz
                </div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted">
                  & Restorationz
                </div>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
              Selma's custom auto body, paint, and restoration shop — serving Selma and
              the surrounding areas. Built for truck guys, classic owners, and anyone who
              cares how their ride actually looks up close.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={SHOP.socials.instagram}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SHOP.socials.facebook}
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-text">
              Navigate
            </h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted">
              <Link href="/" className="transition-colors hover:text-accent">
                Home
              </Link>
              <Link href="/services" className="transition-colors hover:text-accent">
                Services
              </Link>
              <Link href="/contact" className="transition-colors hover:text-accent">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-text">
              Find Us
            </h4>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{SHOP.addressLine1}</span>
              </div>
              <a
                href={SHOP.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" />
                {SHOP.phone}
              </a>
              <a
                href={SHOP.emailHref}
                className="flex items-center gap-2 break-all transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                {SHOP.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-xs uppercase tracking-[0.2em] text-muted md:flex-row md:items-center">
          <span>&copy; {new Date().getFullYear()} {SHOP.name}. All rights reserved.</span>
          <span>Built in Selma. Dialed in right.</span>
        </div>
      </div>
    </footer>
  );
}
