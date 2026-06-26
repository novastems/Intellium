// src/components/layout/Navbar.tsx

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-sm border-b border-[var(--color-border)]/60">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className="text-2xl font-serif leading-none"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            I
          </span>
          <span className="text-sm font-medium tracking-[0.25em] uppercase">
            Intellium
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden sm:block">
          <Button href="#" variant="outline">
            Contact Us
          </Button>
        </div>
      </div>
    </header>
  );
}