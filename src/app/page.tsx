// src/app/page.tsx

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/Hero";
import WhoWeAre from "@/components/sections/WhoWeAre";
import Products from "@/components/sections/Products";
import Timeline from "@/components/sections/Timeline";
import Philosophy from "@/components/sections/Philosophy";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhoWeAre />
      <Products />
      <Timeline />
      <Philosophy />
      <Footer />
    </main>
  );
}