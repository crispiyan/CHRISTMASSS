"use client";

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Bypasser from "@/components/bypasser";
import SupportedSites from "@/components/supported-sites";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";
import AuroraBackground from "@/components/aurora-background";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <AuroraBackground />
      <Navbar />

      <main className="relative flex-1">
        <Hero />

        {/* Bypasser */}
        <div id="bypass" className="relative -mt-8 pb-24 sm:pb-28">
          <Bypasser />
        </div>

        <SupportedSites />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
