// src/components/sections/Timeline.tsx

import { TIMELINE } from "@/lib/constants";

export default function Timeline() {
  return (
    <section className="section relative bg-[var(--color-bg)] border-t border-[var(--color-border)]">
      <div className="container">
        <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-fg-faint)]">
          Our Journey
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-medium text-white">
          Building the future, one milestone at a time.
        </h2>

        <div className="mt-24 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[6px] left-0 right-0 h-px bg-[var(--color-border)]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-10">
            {TIMELINE.map((item) => (
              <div key={item.year} className="relative">
                <div
                  className={`hidden md:block w-3 h-3 rounded-full mb-5 ${
                    item.active
                      ? "bg-[var(--color-accent-blue)]"
                      : "bg-[var(--color-border-strong)]"
                  }`}
                />
                <p className="text-sm font-medium text-white">{item.year}</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-fg-muted)]">
                  {item.title}
                </p>
                <p className="mt-3 text-sm text-[var(--color-fg-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}