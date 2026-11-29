import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CrossingRibbons from "@/components/CrossingRibbons";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import WhatIDo from "@/components/WhatIDo";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col overflow-x-clip w-full transition-colors duration-300">
      {/* Subtle Architectural Grid & Film Grain Texture */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none bg-editorial-grid z-0"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none bg-editorial-grain z-0"
      />

      <Navbar />

      <main className="relative z-10 flex-1 flex flex-col">
        {/* 01. Opening */}
        <Hero />
        {/* Crossing Animated Marquee Ribbons */}
        <CrossingRibbons />
        {/* 02. Work */}
        <Projects />
        {/* 03. Stack */}
        <Skills />
        {/* 04. Story */}
        <About />
        {/* 05. Experience */}
        <Experience />
        {/* 06. Receipts */}
        <Achievements />
        {/* 07. Services */}
        <WhatIDo />
        {/* 08. Contact */}
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
