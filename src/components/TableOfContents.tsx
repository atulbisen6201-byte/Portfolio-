"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useMotionPreference } from "@/context/MotionContext";
import { portfolioData } from "@/data/portfolio";

export const CHAPTERS = [
  {
    number: "01",
    label: "Opening",
    href: "#opening",
    summary: "Volume 01 identity, editorial portrait & current availability",
  },
  {
    number: "02",
    label: "Selected Work",
    href: "#work",
    summary: "CivicFix, EV SmartNav, Skillify & expandable case studies",
  },
  {
    number: "03",
    label: "The Stack",
    href: "#stack",
    summary: "Layered architecture across Languages, Interface, API, Data & Tools",
  },
  {
    number: "04",
    label: "The Story",
    href: "#story",
    summary: "OIST Bhopal, development journey & collaborative builds",
  },
  {
    number: "05",
    label: "Experience",
    href: "#experience",
    summary: "MERN Stack role, academic timeline & verified contributions",
  },
  {
    number: "06",
    label: "The Receipts",
    href: "#receipts",
    summary: "Collectible achievement tickets, coding contest & workshops",
  },
  {
    number: "07",
    label: "Services",
    href: "#services",
    summary: "Frontend, React, responsive design & API integration deliverables",
  },
  {
    number: "08",
    label: "Contact",
    href: "#contact",
    summary: "Direct inquiry modal, copy email & social channels",
  },
];

export default function TableOfContents({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { motionEnabled, scrollTo } = useMotionPreference();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleNavigate = (href: string) => {
    onClose();
    scrollTo(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Table of Contents"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: motionEnabled ? 0.24 : 0.01 }}
          className="fixed inset-0 z-[70] backdrop-blur-md overflow-y-auto"
          style={{ backgroundColor: "var(--overlay-bg)" }}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-8 min-h-screen flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-6 border-b border-[var(--border-color)]">
              <div>
                <span className="type-label text-[var(--accent)] block">
                  VOLUME 01 · INDEX
                </span>
                <h2 className="type-card-title text-[var(--text-primary)] mt-1">
                  Table of Contents
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Table of Contents"
                className="w-10 h-10 border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 8 Chapters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-8">
              {CHAPTERS.map((ch, idx) => (
                <motion.button
                  key={ch.number}
                  type="button"
                  initial={
                    motionEnabled ? { opacity: 0, y: 12 } : { opacity: 1 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: motionEnabled ? 0.28 : 0.01,
                    delay: motionEnabled ? idx * 0.03 : 0,
                  }}
                  onClick={() => handleNavigate(ch.href)}
                  className="group text-left p-5 sm:p-6 border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-bg)] transition-colors cursor-pointer flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="type-label text-[var(--accent)] group-hover:text-[var(--btn-primary-text)] block mb-1.5 transition-colors">
                      CHAPTER {ch.number}
                    </span>
                    <div className="type-card-subtitle-serif">
                      {ch.label}
                    </div>
                    <p className="type-body-sm text-[var(--text-secondary)] group-hover:text-[var(--btn-primary-text)] group-hover:opacity-85 mt-1.5 transition-colors">
                      {ch.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-60 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              ))}
            </div>

            {/* Bottom Identity Strip */}
            <div className="pt-6 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-4 type-meta text-[var(--text-secondary)]">
              <span>
                {portfolioData.personal.name} · {portfolioData.personal.location}
              </span>
              <span className="text-[var(--text-subtle)]">
                {portfolioData.personal.institute}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
