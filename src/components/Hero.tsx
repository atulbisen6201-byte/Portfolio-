"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { personal, socials } = portfolioData;
  const { motionEnabled, scrollTo } = useMotionPreference();

  const initialProps = motionEnabled ? { opacity: 0, y: 18 } : undefined;
  const animateProps = motionEnabled ? { opacity: 1, y: 0 } : undefined;

  return (
    <section
      id="opening"
      className="relative pt-16 sm:pt-20 border-b border-[var(--border-color)] overflow-hidden bg-[var(--bg-primary)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 pt-5 sm:pt-8 pb-10 sm:pb-14">
        {/* Oversized Background Chapter Number */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 right-6 lg:right-14 font-display text-[clamp(8.5rem,18vw,16rem)] leading-none"
          style={{ color: "var(--watermark-color)" }}
        >
          01
        </div>

        {/* Irregular Organic Brush-Stroke SVG */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-14 sm:top-20 -left-8 right-0 z-0"
        >
          <svg
            viewBox="0 0 1200 180"
            fill="none"
            className="w-full h-28 sm:h-40"
            preserveAspectRatio="none"
          >
            <path
              d="M-30 98 C 140 58, 310 122, 520 78 C 710 38, 880 112, 1230 62 L 1230 118 C 910 156, 680 94, 490 128 C 290 162, 120 116, -30 144 Z"
              fill="var(--accent)"
              opacity="0.18"
            />
            <path
              d="M20 92 C 210 66, 440 108, 690 72 C 900 42, 1060 92, 1210 68"
              stroke="var(--accent-secondary)"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.34"
            />
            <circle cx="1040" cy="48" r="7" fill="var(--accent)" opacity="0.45" />
            <circle
              cx="1068"
              cy="36"
              r="3.5"
              fill="var(--accent)"
              opacity="0.55"
            />
          </svg>
        </div>

        {/* Top Editorial Masthead Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <span className="type-label bg-[var(--accent)] text-[var(--btn-primary-hover-text)] px-2.5 py-1">
              VOLUME 01
            </span>
            <span className="type-label text-[var(--text-secondary)]">
              CHAPTER 01 / OPENING
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-4 type-meta text-[var(--text-secondary)]">
            <span className="text-[var(--text-primary)] font-medium">
              {personal.location}
            </span>
            <span aria-hidden="true" className="hidden min-[380px]:inline">·</span>
            <span>{personal.degreeShort}</span>
            <span aria-hidden="true" className="hidden min-[380px]:inline">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-medium">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span>Available</span>
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Oversized Solid + Outlined Typography + Floating Resume Note */}
          <motion.div
            initial={initialProps}
            animate={animateProps}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="mb-6 w-full flex flex-col min-[360px]:flex-row items-start min-[360px]:items-center sm:items-start justify-between gap-6 min-[360px]:gap-2 sm:gap-4 xl:gap-5">
              <div className="select-none relative min-w-0">
                <h1 className="type-hero-display text-[var(--text-primary)]">
                  ATUL
                </h1>
                <div className="type-hero-display text-outline-primary -mt-1.5 sm:-mt-2 pl-3 min-[430px]:pl-4 sm:pl-10 lg:pl-6 xl:pl-10">
                  BISEN
                </div>
              </div>

              {/* Floating Editorial Torn-Paper Resume Card */}
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                type="application/pdf"
                aria-label="Open My Resume PDF in a new tab"
                className={`group relative z-20 shrink-0 self-start min-[360px]:self-center sm:mt-2 w-[166px] min-[360px]:w-[148px] min-[430px]:w-[162px] sm:w-[176px] lg:w-[154px] xl:w-[186px] block cursor-pointer touch-manipulation select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] -rotate-[3deg] ${
                  motionEnabled
                    ? "transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1.5"
                    : ""
                }`}
              >
                {/* Red Paperclip Illustration Over Top Edge */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 60"
                  fill="none"
                  className={`pointer-events-none absolute -top-4 left-4 sm:left-5 z-20 w-7 h-11 drop-shadow-[0_2px_3px_rgba(23,18,15,0.28)] ${
                    motionEnabled
                      ? "transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-3"
                      : ""
                  }`}
                >
                  <path
                    d="M12 24V13a7 7 0 0 1 14 0v26a10 10 0 0 1-20 0V16a4 4 0 0 1 8 0v20"
                    stroke="#A83224"
                    strokeWidth="3.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.5 22V13a6.5 6.5 0 0 1 13 0v24"
                    stroke="#C66D5C"
                    strokeWidth="0.95"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>

                {/* Torn Beige Paper Container with Natural Shadow */}
                <div className="hero-resume-drop relative pointer-events-none">
                  <div className="hero-resume-paper relative px-3.5 sm:px-4 pt-6 pb-4 border border-[#17120F]/15 text-[#17120F]">
                    {/* Paper Texture Overlay */}
                    <div
                      aria-hidden="true"
                      className="bg-editorial-grain absolute inset-0 pointer-events-none opacity-80"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 border border-[#A83224]/30 bg-[#E9DFC9]/75 flex items-center justify-center text-[#A83224]">
                        <FileText className="w-4 h-4" strokeWidth={1.65} />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17120F]/65">
                        PDF
                      </span>
                    </div>

                    <div className="relative z-10">
                      <div className="font-editorial text-lg sm:text-[1.4rem] leading-none text-[#17120F]">
                        My Resume
                      </div>

                      {/* Burgundy Brush Underline */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 130 8"
                        fill="none"
                        className="w-24 sm:w-28 h-2 mt-1.5 mb-2.5"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M1 5.5 C 36 2, 86 1.5, 129 4"
                          stroke="#A83224"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>

                      <div className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.04em] text-[#17120F]/85 group-hover:text-[#A83224] transition-colors inline-flex items-center gap-1 whitespace-nowrap">
                        <span>View Resume</span>
                        <span
                          aria-hidden="true"
                          className={`inline-block ${
                            motionEnabled
                              ? "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              : ""
                          }`}
                        >
                          ↗
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* Role Hierarchy & Hand-drawn underline */}
            <div className="mb-5 space-y-2">
              <div className="relative inline-block max-w-[32ch]">
                <p className="type-lead-serif italic text-[var(--text-primary)]">
                  {personal.role}
                </p>
                <svg
                  viewBox="0 0 360 14"
                  fill="none"
                  className="w-full h-3 mt-1"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8 C 90 3, 210 12, 358 5"
                    stroke="var(--accent)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <p className="type-meta font-medium text-[var(--text-secondary)]">
                {personal.secondaryRole}
              </p>
            </div>

            <p className="type-body text-[var(--text-secondary)] max-w-[52ch] mb-8">
              {personal.headline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 mb-8">
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                className="btn-ivory type-btn inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 cursor-pointer group"
              >
                <span>View Work</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="btn-obsidian type-btn inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 cursor-pointer"
              >
                <span>Start a Project</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5 pt-4 border-t border-[var(--border-color)] w-full">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 py-2 lg:py-1.5 type-meta font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>GitHub</span>
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 py-2 lg:py-1.5 type-meta font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 py-2 lg:py-1.5 type-meta font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <FaInstagram className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Instagram</span>
              </a>
              <a
                href={socials.email}
                className="inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 py-2 lg:py-1.5 type-meta font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail
                  className="w-3.5 h-3.5 text-[var(--accent)]"
                  strokeWidth={1.5}
                />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Vintage Editorial Portrait Composition */}
          <motion.div
            initial={initialProps}
            animate={animateProps}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="lg:col-span-6 relative pt-4 sm:py-5"
          >
            {/* Primary Full-Bleed Vintage Editorial Portrait Composition */}
            <div className="relative w-full max-w-[560px] mx-auto lg:ml-auto">
              {/* Dotted Halftone Pattern Backdrop */}
              <div
                aria-hidden="true"
                className="editorial-halftone-dots absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-40 h-40 sm:w-64 sm:h-64 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="editorial-halftone-dots absolute -bottom-2 left-0 sm:-left-3 w-36 h-36 sm:w-48 sm:h-48 pointer-events-none"
              />

              {/* Circular Editorial Seal Anchored to Portrait Frame */}
              <div
                aria-hidden="true"
                className="flex absolute -top-3 left-1.5 sm:-top-5 sm:-left-3 z-30 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[var(--accent)] flex-col items-center justify-center text-center -rotate-12"
                style={{ backgroundColor: "var(--seal-bg)" }}
              >
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.14em] font-medium text-[var(--accent)]">
                  OIST · CSE
                </span>
                <span className="font-display text-base sm:text-lg text-[var(--text-primary)] leading-none my-0.5">
                  2026
                </span>
                <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.14em] font-medium text-[var(--accent)]">
                  BHOPAL
                </span>
              </div>

              <div className="group relative aspect-[4/3] w-full bg-[#E9DFC9] border-2 border-[var(--text-primary)] shadow-2xl overflow-hidden">
                <Image
                  src={personal.heroVisualUrl}
                  alt="Atul Bisen editorial magazine portrait in crimson shirt against architectural backdrop"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className={`object-cover object-[50%_20%] ${
                    motionEnabled
                      ? "transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      : ""
                  }`}
                />
                <div className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 max-w-[calc(100%-1.25rem)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] px-2.5 sm:px-3 py-1.5 font-mono text-[9.5px] min-[390px]:text-[10.5px] sm:text-[0.6875rem] font-medium uppercase leading-tight tracking-[0.06em] min-[390px]:tracking-[0.11em] sm:tracking-[0.15em] text-right shadow-sm">
                  B.Tech CSE (Data Science) · 7.89 CGPA
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
