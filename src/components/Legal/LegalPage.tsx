// src/components/legal/LegalPage.tsx

import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/footer";

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  return (
    <main>
      <Navbar />
      <section className="bg-[var(--color-bg)] pt-40 pb-28 min-h-screen">
        <div className="container max-w-3xl">
          <span className="text-xs tracking-[0.2em] uppercase text-[var(--color-fg-faint)]">
            Legal
          </span>
          <h1 className="mt-4 text-4xl font-medium text-white">{title}</h1>
          <p className="mt-3 text-sm text-[var(--color-fg-faint)]">
            Last updated: {lastUpdated}
          </p>

          <div className="mt-14 space-y-8 text-sm text-[var(--color-fg-muted)] leading-relaxed">
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}