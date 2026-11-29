"use client";

import React from "react";
import { Marquee } from "@/components/Marquee";

const RIBBON_ONE_ITEMS = [
  "ATUL BISEN",
  "CREATIVE DEVELOPER",
  "FRONTEND ENGINEER",
  "BUILDING FOR THE WEB",
];

const RIBBON_TWO_ITEMS = [
  "REACT.JS",
  "NEXT.JS",
  "TYPESCRIPT",
  "MERN STACK",
  "OPEN TO OPPORTUNITIES",
];

export default function CrossingRibbons() {
  return (
    <section
      aria-label="Editorial crossing marquee ribbons"
      className="relative w-full overflow-hidden py-6 sm:py-8 xl:py-10 bg-[var(--bg-primary)] border-b border-[var(--border-color)] select-none"
    >
      <div className="relative w-full flex flex-col justify-center">
        {/* RIBBON 1 — BACK LAYER (Right-to-Left) */}
        <div
          className="relative z-10 w-[114%] -ml-[7%] overflow-hidden -rotate-[2deg] translate-y-2 sm:translate-y-3 py-3 sm:py-3.5 border-y-2 shadow-md transition-colors duration-300"
          style={{
            backgroundColor: "var(--ribbon1-bg)",
            color: "var(--ribbon1-text)",
            borderColor: "var(--ribbon1-border)",
          }}
        >
          <Marquee
            items={RIBBON_ONE_ITEMS}
            separator="✦"
            speed="normal"
            itemClassName="font-display text-[clamp(1.15rem,2.4vw,2.15rem)] tracking-[0.07em] uppercase leading-none"
          />
        </div>

        {/* RIBBON 2 — FRONT LAYER (Left-to-Right, cleanly occludes back ribbon at crossing) */}
        <div
          className="relative z-20 w-[114%] -ml-[7%] overflow-hidden rotate-[2deg] -translate-y-1 sm:-translate-y-2 py-3 sm:py-3.5 border-y-2 shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-colors duration-300"
          style={{
            backgroundColor: "var(--ribbon2-bg)",
            color: "var(--ribbon2-text)",
            borderColor: "var(--ribbon2-border)",
          }}
        >
          <Marquee
            items={RIBBON_TWO_ITEMS}
            separator="✦"
            speed="slow"
            reverse
            itemClassName="font-display text-[clamp(1.15rem,2.4vw,2.15rem)] tracking-[0.07em] uppercase leading-none"
          />
        </div>
      </div>
    </section>
  );
}
