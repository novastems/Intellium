// src/components/sections/Hero.tsx

import Button from "@/components/ui/Button";
import Starfield from "@/components/hero/Starfield";
import Monolith from "@/components/hero/Monolith";
import Globe from "@/components/hero/Globe";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[var(--color-bg)] flex flex-col">
      <Starfield />
      <Globe />

      <div className="container relative z-10 flex-1 flex flex-col items-center justify-center text-center py-28">
        <Monolith />

        <h1 className="mt-5 text-4xl md:text-[3.4rem] font-medium leading-[1.15] max-w-3xl text-white">
          Building Intelligent Systems
          <br />
          for the Future.
        </h1>

        <p className="mt-7 max-w-xl text-sm md:text-base text-[var(--color-fg-muted)] leading-relaxed">
          We create AI-powered technologies that expand human capability,
          accelerate discovery, and transform how people interact with
          knowledge.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Button href="#products" showArrow variant="solid">
            Explore Products
          </Button>
          <Button href="#philosophy" variant="outline">
            Our Vision
          </Button>
        </div>
      </div>
    </section>
  );
}