// src/components/sections/Philosophy.tsx

export default function Philosophy() {
  return (
    <section id="philosophy" className="section relative bg-[var(--color-bg)] border-t border-[var(--color-border)] overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-12 items-center">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-fg-faint)]">
              Our Philosophy
            </span>
            <h2 className="mt-5 text-3xl md:text-4xl font-medium text-white leading-tight">
              Technology should{" "}
              <span className="text-[var(--color-accent-blue)]">extend</span>{" "}
              human potential, not replace it.
            </h2>
          </div>

          <p className="text-sm text-[var(--color-fg-muted)] leading-relaxed max-w-sm">
            We believe the most powerful systems are those that help people
            think, learn, and create more effectively. Our goal is to build
            technology that serves humanity and inspires generations to come.
          </p>

          {/* Wireframe orb */}
          <div className="relative w-[160px] h-[160px] mx-auto hidden md:block">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.15) 35%, rgba(255,255,255,0) 65%)",
              }}
            />
            <div className="absolute inset-0 border border-[rgba(180,195,220,0.35)] rounded-full" />
            <div className="absolute inset-0 border border-[rgba(180,195,220,0.25)] rounded-full rotate-45 scale-x-75" />
            <div className="absolute inset-0 border border-[rgba(180,195,220,0.25)] rounded-full -rotate-45 scale-x-75" />
            <div className="absolute inset-0 border border-[rgba(180,195,220,0.2)] rounded-full scale-y-50" />
          </div>
        </div>
      </div>
    </section>
  );
}