"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";
import { Reveal } from "@/components/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { journeySteps } = portfolioData;
  const { motionEnabled } = useMotionPreference();
  const photoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled || !photoContainerRef.current) return;

    const container = photoContainerRef.current;
    const mm = gsap.matchMedia(container);

    mm.add("(min-width: 768px)", () => {
      const frames = container.querySelectorAll(".story-photo");
      if (frames.length === 0) return;

      gsap.fromTo(
        frames,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      const frames = container.querySelectorAll(".story-photo");
      if (frames.length === 0) return;

      gsap.fromTo(
        frames,
        { y: 14 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 95%",
            once: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [motionEnabled]);

  return (
    <section
      id="story"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-x-clip scroll-mt-20 transition-colors duration-300"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-6 right-6 sm:right-8 lg:right-14 font-display text-[clamp(5.5rem,8vw,7.5rem)] leading-none"
          style={{ color: "var(--watermark-color)" }}
        >
          04
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Title & Intro */}
          <Reveal className="lg:col-span-3 space-y-5 lg:sticky lg:top-28">
            <span className="type-label text-[var(--accent)] block">
              CHAPTER 04 / STORY
            </span>

            <h2 className="type-section-heading text-[var(--text-primary)]">
              The
              <br />
              <span className="italic text-[var(--accent)]">Story</span>
            </h2>

            <div className="inline-block border border-[var(--accent)] px-2.5 py-1 type-label text-[var(--accent)]">
              OIST BHOPAL · CSE (DS)
            </div>

            <p className="type-body text-[var(--text-secondary)] max-w-[38ch] pt-1">
              From computer science fundamentals at OIST Bhopal to shipping
              responsive React applications and collaborating on enterprise MERN
              platforms.
            </p>
          </Reveal>

          {/* Center Column: Editorial Photo Composition */}
          <div ref={photoContainerRef} className="lg:col-span-4 relative py-4">
            <div className="relative max-w-[276px] sm:max-w-[332px] mx-auto">
              {/* Top Torn-Paper Editorial Polaroid Composition */}
              <div
                className={`story-photo story-polaroid-stage relative -rotate-[2deg] z-10 ${
                  motionEnabled
                    ? "transition-transform duration-500 ease-out hover:rotate-0"
                    : ""
                }`}
              >
                {/* Peeking Halftone Print Dots Behind Frame */}
                <div
                  aria-hidden="true"
                  className="editorial-halftone-dots absolute -top-3 -right-2 sm:-top-4 sm:-right-4 w-28 h-28 opacity-75 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="editorial-halftone-dots absolute bottom-8 -left-2 sm:-left-4 w-24 h-24 opacity-60 pointer-events-none"
                />

                {/* Subtle Brush-Stroke & Tinted Backing Layer */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 rotate-[3deg] border border-[var(--story-ink)]/15 pointer-events-none"
                  style={{ backgroundColor: "var(--story-mat-bg)" }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 44"
                  fill="none"
                  className="pointer-events-none absolute -left-1.5 sm:-left-4 lg:-left-3 xl:-left-6 top-14 sm:top-16 w-14 sm:w-20 h-7 sm:h-9 -rotate-12 opacity-65"
                >
                  <path
                    d="M4 26 C 32 10, 74 34, 114 14"
                    stroke="var(--story-secondary)"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Torn-Paper Polaroid Card (Filter Drop-Shadow on Clipped Edges) */}
                <div className="story-polaroid-drop relative">
                  <div className="story-polaroid-paper relative p-3 pb-7 border border-[var(--story-ink)]/15">
                    {/* Aged Paper Grain Texture Overlay */}
                    <div
                      aria-hidden="true"
                      className="bg-editorial-grain absolute inset-0 pointer-events-none opacity-80"
                    />

                    {/* Crisp Photo Inner Window */}
                    <div className="relative z-10 aspect-[708/694] w-full bg-[#151112] border border-[var(--story-ink)]/20 overflow-hidden">
                      <Image
                        src="/images/story-atul.jpg"
                        alt="Atul Bisen"
                        fill
                        sizes="(max-width: 640px) 300px, 332px"
                        className="object-cover object-center"
                      />

                      {/* Subtle Editorial Corner Registration Brackets */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-l-[1.5px] border-b-[1.5px] border-[#F8EBD5]/75"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-r-[1.5px] border-b-[1.5px] border-[#F8EBD5]/75"
                      />
                    </div>

                    {/* Bold Nameplate + Curved Burgundy Brush Underline */}
                    <div className="relative z-10 pt-3.5 px-1.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 shrink-0 inline-block"
                          style={{ backgroundColor: "var(--story-burgundy)" }}
                        />
                        <span
                          className="font-mono text-[13px] sm:text-sm font-bold uppercase tracking-[0.26em] leading-none"
                          style={{ color: "var(--story-ink)" }}
                        >
                          ATUL BISEN
                        </span>
                      </div>

                      <svg
                        aria-hidden="true"
                        viewBox="0 0 180 10"
                        fill="none"
                        className="w-40 h-2.5 mt-1.5 ml-4"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M2 7.5 C 48 2.5, 118 2, 178 4.5"
                          stroke="var(--story-burgundy)"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Top Center Red Masking Tape */}
                <span
                  aria-hidden="true"
                  className="story-red-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-5 rotate-[4deg] opacity-90 z-20 pointer-events-none"
                />

                {/* Bottom-Right Corner Red Masking Tape */}
                <span
                  aria-hidden="true"
                  className="story-red-tape absolute bottom-4 right-3 w-12 sm:w-14 h-4 -rotate-[9deg] opacity-85 z-20 pointer-events-none"
                />
              </div>

              {/* Bottom Overlapping Polaroid Frame */}
              <div className="story-photo relative bg-[#F5EEDF] text-[#171512] p-2.5 pb-7 shadow-2xl border border-[#C7BBA6]/60 rotate-3 -mt-3 ml-3 sm:ml-10 lg:ml-4 xl:ml-10 transition-transform duration-300 hover:rotate-0 z-20">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 right-6 w-14 h-5 bg-[var(--accent)]/60 -rotate-6 shadow-xs"
                />
                <div className="relative aspect-[4/3] w-full bg-[#11110F] overflow-hidden">
                  <Image
                    src="/projects/civicfix-preview.svg"
                    alt="Building CivicFix and full-stack interfaces"
                    fill
                    unoptimized
                    sizes="280px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="type-meta text-[#171512]/85 mt-2.5 px-1">
                  Building Real-World Products
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered 01–06 Story Chapters */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {journeySteps.map((step) => (
                <div
                  key={step.number}
                  className="py-5 flex items-start gap-5 group"
                >
                  <span className="type-meta font-medium text-[var(--accent)] group-hover:text-[var(--text-primary)] transition-colors pt-0.5 shrink-0 tabular-nums">
                    {step.number}
                  </span>
                  <div className="max-w-[54ch]">
                    <h3 className="type-subheading text-[var(--text-primary)] mb-1">
                      {step.title}
                    </h3>
                    <p className="type-body-sm text-[var(--text-secondary)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
