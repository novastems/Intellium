// src/components/sections/WhoWeAre.tsx

import { Crosshair, Eye } from "lucide-react";
import Link from "next/link";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="section relative bg-[var(--color-bg)]">
      <div className="container">
        <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-fg-faint)]">
          Who We Are
        </span>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr] gap-14 md:gap-20">
          {/* Intellium intro */}
          <div>
            <h2 className="text-3xl font-medium text-white">Intellium</h2>
            <p className="mt-1 text-lg text-[var(--color-fg-muted)]">
              Artificial Intelligence &amp; Technology
            </p>
            <p className="mt-5 text-sm text-[var(--color-fg-muted)] leading-relaxed max-w-md">
              Founded with the vision of creating intelligent systems that
              empower people to learn, create, discover, and innovate.
            </p>
            <Link
              href="#"
              className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--color-accent-blue)] hover:underline"
            >
              Learn more about us <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Mission */}
          <div className="md:border-l md:border-[var(--color-border)] md:pl-14">
            <div className="w-9 h-9 rounded-full border border-[var(--color-border-strong)] flex items-center justify-center">
              <Crosshair size={14} strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-base font-medium text-white">Mission</h3>
            <p className="mt-2 text-sm text-[var(--color-fg-muted)] leading-relaxed">
              Build technology that amplifies human potential.
            </p>
          </div>

          {/* Vision */}
          <div className="md:border-l md:border-[var(--color-border)] md:pl-14">
            <div className="w-9 h-9 rounded-full border border-[var(--color-border-strong)] flex items-center justify-center">
              <Eye size={14} strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 text-base font-medium text-white">Vision</h3>
            <p className="mt-2 text-sm text-[var(--color-fg-muted)] leading-relaxed">
              Create intelligent systems that improve how humanity accesses
              knowledge and solves problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}