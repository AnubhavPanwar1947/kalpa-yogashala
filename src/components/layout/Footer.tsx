import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { institute, navLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-yoga-warm bg-yoga-sand/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex flex-col items-start">
          <BrandLogo variant="footer" linked={false} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-yoga-earth">
            {institute.tagline}
          </p>
          {institute.instagram && (
            <a
              href={institute.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-sm font-bold text-yoga-text-link hover:text-yoga-text-hindu hover:underline"
            >
              @kalpa_yogashala on Instagram
            </a>
          )}
        </div>

        <div>
          <p className="text-eyebrow-dharma text-sm font-bold uppercase tracking-[0.2em]">
            Visit us
          </p>
          <p className="mt-3 text-sm text-yoga-earth">{institute.address}</p>
          <p className="mt-1 text-sm text-yoga-earth">{institute.hours}</p>
          <p className="mt-1 text-sm text-yoga-earth">
            <a href={`tel:${institute.phone.replace(/\s/g, "")}`} className="hover:text-yoga-text-hindu">
              {institute.phone}
            </a>
          </p>
          {institute.googleMaps && (
            <a
              href={institute.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-bold text-yoga-text-link hover:underline"
            >
              Get directions →
            </a>
          )}
        </div>

        <div>
          <p className="text-eyebrow-dharma text-sm font-bold uppercase tracking-[0.2em]">
            Quick links
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-yoga-earth transition-colors hover:text-yoga-text-hindu"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-yoga-warm/50 px-4 py-5 text-center text-xs text-yoga-slate">
        © {new Date().getFullYear()} {institute.name}. All rights reserved.
        <span className="mx-2 text-yoga-text-sacred">·</span>
        <span className="italic">Namaste</span>
      </div>
    </footer>
  );
}
