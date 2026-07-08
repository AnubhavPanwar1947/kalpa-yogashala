"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { institute, navLinksLeft, navLinksRight } from "@/lib/site-data";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-yoga-sand text-yoga-text-hindu"
          : "text-yoga-earth hover:text-yoga-text-buddhist"
      }`}
    >
      {label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-yoga-warm bg-yoga-mist/90 backdrop-blur-md">
      <div className="bg-dharma-strip h-1" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden items-center justify-between gap-6 py-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <nav className="flex items-center justify-end gap-1 xl:gap-2">
            {navLinksLeft.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="flex justify-center px-4">
            <BrandLogo />
          </div>

          <nav className="flex items-center justify-start gap-1 xl:gap-2">
            {navLinksRight.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-between gap-3 py-3 lg:hidden">
          <BrandLogo />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-yoga-sand px-4 py-2 text-sm font-medium text-yoga-text-buddhist"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-yoga-sand py-3 lg:hidden">
            {[...navLinksLeft, ...navLinksRight].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-yoga-earth hover:bg-yoga-sand hover:text-yoga-text-hindu"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-yoga-vermillion px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              Book a trial
            </Link>
          </nav>
        )}
      </div>

      <p className="hidden border-t border-yoga-sand/80 py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.35em] text-yoga-sage lg:block">
        {institute.tagline}
      </p>
    </header>
  );
}
