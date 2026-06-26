// src/components/layout/Footer.tsx

import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/constants";

function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.8L4.7 22H2l8.1-9.3L1.5 2h7l4.8 6.2L18.9 2Zm-2.4 18h1.9L7.7 4H5.6L16.5 20Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.5 0h3.8v1.7h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V21h-4V9Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.49 2.87 8.3 6.84 9.64.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.93.85.09-.66.34-1.12.62-1.38-2.22-.26-4.55-1.13-4.55-5.03 0-1.11.38-2.02 1-2.73-.1-.26-.44-1.3.1-2.7 0 0 .84-.27 2.75 1.05a9.34 9.34 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.54 1.4.2 2.44.1 2.7.62.71 1 1.62 1 2.73 0 3.91-2.34 4.77-4.57 5.02.36.32.67.94.67 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-bg)] border-t border-[var(--color-border)]">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span
                className="text-xl leading-none"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                I
              </span>
              <span className="text-xs font-medium tracking-[0.25em] uppercase">
                Intellium
              </span>
            </Link>
            <p className="mt-4 text-sm text-[var(--color-fg-muted)] leading-relaxed max-w-[200px]">
              Building intelligent systems for the future.
            </p>
            <div className="mt-5 flex items-center gap-4 text-[var(--color-fg-muted)]">
              <Link href="#" aria-label="Twitter">
                <TwitterIcon />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <LinkedinIcon />
              </Link>
              <Link href="#" aria-label="GitHub">
                <GithubIcon />
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-medium text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-fg-muted)] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--color-border)] text-xs text-[var(--color-fg-faint)]">
          © 2023 Intellium. All rights reserved.
        </div>
      </div>
    </footer>
  );
}