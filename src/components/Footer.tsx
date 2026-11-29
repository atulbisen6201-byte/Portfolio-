"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";
import { Reveal } from "@/components/Reveal";

export default function Footer() {
  const { personal, socials } = portfolioData;
  const { scrollTo, motionEnabled } = useMotionPreference();

  const handleReadAgain = () => {
    scrollTo(0);
  };

  return (
    <footer className="bg-[var(--bg-primary)] text-[var(--text-secondary)] pt-14 sm:pt-16 pb-10 transition-colors duration-300 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* End of Volume 01 Closing Feature + Original 3D Magazine/Book Mockup */}
        <Reveal>
          <div className="pb-10 mb-8 border-b border-[var(--border-color)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Heading, Symbol & Read It Again CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 bg-[var(--accent)] inline-block"
                />
                <span className="type-label text-[var(--text-secondary)]">
                  CLOSING COLOPHON · EDITION 2026
                </span>
              </div>

              <h2 className="type-footer-display text-[var(--text-primary)]">
                END OF
                <br />
                <span className="text-[var(--accent)]">VOLUME 01</span>
              </h2>

              <p className="type-lead-serif italic text-[var(--text-secondary)] max-w-[38ch]">
                Thank you for reading through the projects, stack, and story of{" "}
                <span className="not-italic text-[var(--text-primary)]">
                  {personal.name}
                </span>
                .
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReadAgain}
                  className="btn-ivory type-btn inline-flex items-center gap-2 px-5 py-3.5 cursor-pointer group"
                >
                  <span>Read It Again</span>
                  <ArrowUp
                    className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </div>

            {/* Right: Original 3D Portfolio Book / Magazine Mockup */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className={`book-3d-stage py-4 ${
                  motionEnabled ? "animate-book-float" : ""
                }`}
              >
                <div className="book-3d-object relative w-[220px] sm:w-[260px] h-[296px] sm:h-[345px] flex">
                  {/* Book Spine */}
                  <div
                    className="w-7 h-full border-y border-l border-[var(--border-color)] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--btn-primary-hover-text)",
                    }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] -rotate-90 whitespace-nowrap font-medium">
                      VOL. 01 · ATUL BISEN · 2026
                    </span>
                  </div>

                  {/* Book Front Cover */}
                  <div className="relative flex-1 h-full bg-[var(--bg-card)] border border-[var(--border-color)] p-4 sm:p-5 flex flex-col justify-between shadow-2xl overflow-hidden">
                    {/* Subtle Halftone Cover Accent */}
                    <div
                      aria-hidden="true"
                      className="editorial-halftone-dots absolute top-0 right-0 w-28 h-28 opacity-55 pointer-events-none"
                    />

                    {/* Top Cover Stamp */}
                    <div className="relative z-10 flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        EDITION 2026
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 bg-[var(--accent)]"
                      />
                    </div>

                    {/* Center Cover Typography */}
                    <div className="relative z-10 my-auto">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-medium text-[var(--accent)] block mb-2">
                        DIGITAL MONOGRAPH
                      </span>
                      <div className="font-display text-3xl sm:text-4xl uppercase tracking-[0.02em] text-[var(--text-primary)] leading-[0.9]">
                        ATUL
                        <br />
                        BISEN
                      </div>
                      <div className="h-[3px] w-14 bg-[var(--accent)] my-3" />
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-medium text-[var(--text-primary)]">
                        {personal.role}
                      </div>
                      <p className="font-editorial italic text-sm text-[var(--text-secondary)] mt-1">
                        Selected Works &amp; Case Studies
                      </p>
                    </div>

                    {/* Bottom Cover Metadata */}
                    <div className="relative z-10 pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                      <span>BHOPAL, INDIA</span>
                      <span>VOL. 01</span>
                    </div>
                  </div>

                  {/* Subtle Realistic Page-Edge Stack on Right */}
                  <div
                    aria-hidden="true"
                    className="w-2.5 h-[96%] my-auto border-y border-r border-[var(--border-color)] opacity-85"
                    style={{
                      background:
                        "repeating-linear-gradient(to right, var(--bg-secondary) 0px, var(--bg-secondary) 1px, var(--border-color) 1px, var(--border-color) 2px)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Colophon & Credits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-[var(--border-color)]">
          <div className="space-y-1.5">
            <span className="type-label text-[var(--accent)] block">
              Author
            </span>
            <p className="type-subheading text-sm text-[var(--text-primary)]">
              {personal.name}
            </p>
            <div className="space-y-0.5">
              <p className="type-body-sm text-[13px] font-medium text-[var(--text-primary)]">
                {personal.role}
              </p>
              <p className="type-body-sm text-[13px] text-[var(--text-secondary)]">
                {personal.secondaryRole}
              </p>
            </div>
            <p className="type-meta text-[var(--text-subtle)]">
              {personal.location}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="type-label text-[var(--accent)] block">
              Typography
            </span>
            <p className="type-body-sm text-[13px] font-medium text-[var(--text-primary)]">
              Instrument Serif · Anton
            </p>
            <p className="type-body-sm text-[13px] text-[var(--text-secondary)]">
              Archivo · JetBrains Mono
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="type-label text-[var(--accent)] block">
              Built With
            </span>
            <p className="type-body-sm text-[13px] font-medium text-[var(--text-primary)]">
              Next.js · React · TypeScript
            </p>
            <p className="type-body-sm text-[13px] text-[var(--text-secondary)]">
              Tailwind CSS · Framer Motion · GSAP · Lenis
            </p>
          </div>

          <div className="space-y-2.5 sm:text-right">
            <span className="type-label text-[var(--accent)] block">
              Channels
            </span>
            <div className="flex items-center sm:justify-end gap-2.5 lg:gap-2">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 lg:w-9 lg:h-9 border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 lg:w-9 lg:h-9 border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FaLinkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 lg:w-9 lg:h-9 border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={socials.email}
                aria-label="Email"
                className="w-10 h-10 lg:w-9 lg:h-9 border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 type-meta text-[var(--text-subtle)]">
          <p>Copyright &copy; 2026 {personal.name}. All rights reserved.</p>
          <p>Volume 01 · {personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
