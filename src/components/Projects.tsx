"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioData, ProjectItem } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";
import { Reveal, ChapterHeader } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

gsap.registerPlugin(ScrollTrigger);

type ProjectMotif = "civic" | "ev" | "skillify";

interface ProjectEditorialMeta {
  domain: string;
  tag: string;
  mark: string;
  motif: ProjectMotif;
  matTiltClass: string;
  sheetTiltClass: string;
  halftonePrimaryClass: string;
  halftoneSecondaryClass: string;
}

const PROJECT_EDITORIAL_META: Record<string, ProjectEditorialMeta> = {
  "civic-fix": {
    domain: "civicfix.app",
    tag: "WARD GPS · SLA",
    mark: "///",
    motif: "civic",
    matTiltClass: "lg:-rotate-[1.2deg] group-hover:rotate-0",
    sheetTiltClass: "-rotate-[2.4deg] group-hover:-rotate-[1.2deg]",
    halftonePrimaryClass: "-top-2 right-1 sm:right-2 w-40 h-40",
    halftoneSecondaryClass: "-bottom-2 left-1 sm:left-2 w-32 h-28",
  },
  "ev-smartnav": {
    domain: "evsmartnav.app",
    tag: "EV ROUTE · 150kW",
    mark: "02 //",
    motif: "ev", 
    matTiltClass: "lg:rotate-[1.1deg] group-hover:rotate-0",
    sheetTiltClass: "rotate-[2.3deg] group-hover:rotate-[1.1deg]",
    halftonePrimaryClass: "-top-2 left-1 sm:left-2 w-40 h-40",
    halftoneSecondaryClass: "-bottom-2 right-1 sm:right-2 w-36 h-28",
  },
  skillify: {
    domain: "skillify.app",
    tag: "GEMINI AI · 3D VR",
    mark: "✦✦✦",
    motif: "skillify",
    matTiltClass: "lg:-rotate-[0.9deg] group-hover:rotate-0",
    sheetTiltClass: "-rotate-[2deg] group-hover:-rotate-[0.9deg]",
    halftonePrimaryClass: "-top-2 right-1 sm:right-2 w-44 h-36",
    halftoneSecondaryClass: "-bottom-2 left-2 sm:left-4 w-36 h-32",
  },
};

const DEFAULT_EDITORIAL_META: ProjectEditorialMeta = {
  domain: "portfolio.app",
  tag: "WEB ENGINEERING",
  mark: "///",
  motif: "civic",
  matTiltClass: "lg:-rotate-[1deg] group-hover:rotate-0",
  sheetTiltClass: "-rotate-[2deg] group-hover:-rotate-[1deg]",
  halftonePrimaryClass: "-top-2 right-2 w-40 h-40",
  halftoneSecondaryClass: "-bottom-2 left-2 w-32 h-28",
};

function getProjectMeta(id: string): ProjectEditorialMeta {
  return PROJECT_EDITORIAL_META[id] ?? DEFAULT_EDITORIAL_META;
}

/** Compact hand-crafted corner emblem matching each project's domain identity. */
function ProjectCornerStamp({ motif }: { motif: ProjectMotif }) {
  return (
    <div
      aria-hidden="true"
      className="flex absolute -bottom-2 -left-1.5 sm:-bottom-3 sm:-left-3 z-30 w-11 h-11 sm:w-14 sm:h-14 border shadow-md items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5"
      style={{
        backgroundColor: "var(--project-mat-bg)",
        borderColor: "var(--project-accent)",
        color: "var(--project-accent-ink)",
      }}
    >
      {motif === "civic" && (
        <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7 sm:w-9 sm:h-9">
          <path
            d="M7 33V17l6-3v19M15 33V11l8-3v25M25 33V19l7-2v16"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="11" r="3" fill="var(--project-accent)" />
          <path
            d="M4 33h32"
            stroke="var(--project-mat-ink)"
            strokeWidth="1.2"
          />
        </svg>
      )}
      {motif === "ev" && (
        <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7 sm:w-9 sm:h-9">
          <path
            d="M8 29c5-9 11-11 24-17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 2"
            strokeLinecap="round"
          />
          <path
            d="M21 8l-5 10h6l-3 9 7-11h-6l1-8z"
            fill="var(--project-accent)"
          />
          <circle
            cx="9"
            cy="29"
            r="2.5"
            fill="var(--project-mat-bg)"
            stroke="var(--project-mat-ink)"
            strokeWidth="1.4"
          />
        </svg>
      )}
      {motif === "skillify" && (
        <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7 sm:w-9 sm:h-9">
          <polygon
            points="20,7 31,14 31,26 20,33 9,26 9,14"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M9 14l11 6 11-6M20 20v13"
            stroke="var(--project-mat-ink)"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="20" r="2.6" fill="var(--project-accent)" />
        </svg>
      )}
    </div>
  );
}

/** Paper-tape accent configuration tailored to each project's motif. */
function ProjectTapeAccents({ motif }: { motif: ProjectMotif }) {
  if (motif === "ev") {
    return (
      <>
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-5 w-14 h-4 -rotate-6 z-20 opacity-85 shadow-xs"
          style={{ backgroundColor: "var(--project-accent)" }}
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-2 right-6 w-12 h-3.5 rotate-3 z-20 opacity-75 shadow-xs"
          style={{ backgroundColor: "var(--project-accent)" }}
        />
      </>
    );
  }

  if (motif === "skillify") {
    return (
      <>
        <span
          aria-hidden="true"
          className="absolute -top-2.5 right-10 w-16 h-4 rotate-3 z-20 opacity-85 shadow-xs"
          style={{ backgroundColor: "var(--project-accent)" }}
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute top-1/2 -left-2 w-4 h-12 -rotate-2 z-20 opacity-70 shadow-xs"
          style={{ backgroundColor: "var(--project-accent)" }}
        />
      </>
    );
  }

  return (
    <>
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rotate-2 z-20 opacity-85 shadow-xs"
        style={{ backgroundColor: "var(--project-accent)" }}
      />
      <span
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-2 right-8 w-14 h-3.5 -rotate-3 z-20 opacity-75 shadow-xs"
        style={{ backgroundColor: "var(--project-accent)" }}
      />
    </>
  );
}

export default function Projects() {
  const { projects, socials, projectCategoryMarquee } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedPanel, setExpandedPanel] = useState(true);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null
  );
  const { motionEnabled } = useMotionPreference();

  const activeProject = projects[activeIndex];
  const activeMeta = getProjectMeta(activeProject.id);
  const nextIndex = (activeIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewProject(null);
      }
    };
    if (previewProject) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewProject]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
    return () => window.clearTimeout(timer);
  }, [activeIndex, expandedPanel]);

  return (
    <section
      id="work"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-hidden scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <Reveal>
          <ChapterHeader
            chapter="CHAPTER 02 / WORK"
            title="Selected Projects"
            subtitle="Verified full-stack and frontend builds solving real-world problems in civic tracking, EV navigation, and AI career guidance."
            rightSlot={
              <div
                data-project={activeProject.id}
                className="flex flex-col items-start lg:items-end gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5">
                    {projects.map((proj, idx) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select ${proj.title}`}
                        className="h-9 px-1 flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className="block h-2 rounded-full transition-all duration-300"
                          style={{
                            width: idx === activeIndex ? "20px" : "8px",
                            backgroundColor:
                              idx === activeIndex
                                ? "var(--project-accent)"
                                : "var(--border-color)",
                          }}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="type-meta text-[var(--text-secondary)] tabular-nums">
                    ( 0{activeIndex + 1} / 0{projects.length} )
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="w-10 h-10 lg:w-9 lg:h-9 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="w-10 h-10 lg:w-9 lg:h-9 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] flex items-center justify-center hover:bg-[var(--btn-primary-hover)] hover:text-[var(--btn-primary-hover-text)] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            }
          />
        </Reveal>

        {/* Main Showcase Composition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            data-project={activeProject.id}
            initial={motionEnabled ? { opacity: 0, y: 12 } : { opacity: 1 }}
            animate={{ opacity: 1, y: 0 }}
            exit={motionEnabled ? { opacity: 0, y: -12 } : { opacity: 0 }}
            transition={{
              duration: motionEnabled ? 0.3 : 0.01,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center"
          >
            {/* Left: Layered Editorial Collage & Mounted Project Frame */}
            <div className="lg:col-span-7 xl:col-span-6 relative p-2 sm:p-5">
              {/* Halftone Dot Screening Layers */}
              <div
                aria-hidden="true"
                className={`editorial-halftone-dots absolute pointer-events-none opacity-80 ${activeMeta.halftonePrimaryClass}`}
              />
              <div
                aria-hidden="true"
                className={`editorial-halftone-dots absolute pointer-events-none opacity-65 ${activeMeta.halftoneSecondaryClass}`}
              />

              <div className={motionEnabled ? "group relative" : "relative"}>
                {/* Painted Accent Backing Sheet */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-1.5 sm:inset-1 pointer-events-none ${
                    motionEnabled
                      ? `transition-transform duration-500 ease-out ${activeMeta.sheetTiltClass}`
                      : ""
                  }`}
                  style={{
                    backgroundColor: "var(--project-accent)",
                    opacity: 0.9,
                  }}
                />

                {/* Offset Secondary Paper Layer */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-0 translate-x-2 translate-y-2 border pointer-events-none ${
                    motionEnabled
                      ? `transition-transform duration-500 ease-out ${activeMeta.sheetTiltClass}`
                      : ""
                  }`}
                  style={{
                    backgroundColor: "var(--project-mat-surface)",
                    borderColor: "var(--project-mat-border)",
                  }}
                />

                {/* Primary Paper Mat Card */}
                <div
                  className={`relative border p-3 sm:p-4 shadow-2xl ${
                    motionEnabled
                      ? `transition-transform duration-500 ease-out ${activeMeta.matTiltClass}`
                      : ""
                  }`}
                  style={{
                    backgroundColor: "var(--project-mat-bg)",
                    borderColor: "var(--project-mat-border)",
                    color: "var(--project-mat-ink)",
                  }}
                >
                  {/* Subtle Paper Grain Tint */}
                  <div
                    aria-hidden="true"
                    className="bg-editorial-grain absolute inset-0 pointer-events-none opacity-55"
                  />

                  {/* Architectural Tape Tabs */}
                  <ProjectTapeAccents motif={activeMeta.motif} />

                  {/* Inner Archival Frame Around Editorial Project Mockup */}
                  <div
                    className="relative z-10 border overflow-hidden shadow-md"
                    style={{
                      borderColor: "var(--project-mat-border)",
                      backgroundColor: "var(--project-mat-surface)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      aria-label={`Inspect ${activeProject.title} full preview`}
                      className="group/preview relative block w-full aspect-[3/2] overflow-hidden cursor-pointer"
                    >
                      <Image
                        src={activeProject.image}
                        alt={`${activeProject.title} editorial showcase mockup`}
                        fill
                        unoptimized={activeProject.image.endsWith(".svg")}
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className={`object-cover object-center ${
                          motionEnabled
                            ? "transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]"
                            : ""
                        }`}
                      />
                      <div className="absolute inset-0 bg-[#151112]/35 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center">
                        <span
                          className="px-3.5 py-2 bg-[#151112]/95 border type-label text-[#F0E6D8] inline-flex items-center gap-2 shadow-lg"
                          style={{ borderColor: "var(--project-accent)" }}
                        >
                          <Expand
                            className="w-3.5 h-3.5"
                            style={{ color: "var(--project-accent)" }}
                            strokeWidth={1.5}
                          />
                          <span>Inspect Preview</span>
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Overlapping Editorial Corner Motif Stamp */}
                  <ProjectCornerStamp motif={activeMeta.motif} />

                  {/* Bottom Plaque Footer Inside Paper Mat */}
                  <div
                    className="relative z-10 mt-3.5 pt-3 border-t flex items-center justify-between gap-3 pl-10 sm:pl-12"
                    style={{ borderColor: "var(--project-mat-border)" }}
                  >
                    <div className="min-w-0 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span
                        className="font-display text-2xl sm:text-[1.75rem] uppercase tracking-[0.03em] leading-none"
                        style={{ color: "var(--project-mat-ink)" }}
                      >
                        {activeProject.title}
                      </span>
                      <span
                        className="font-mono text-[11px] truncate max-w-[28ch]"
                        style={{ color: "var(--project-mat-muted)" }}
                      >
                        {activeProject.category}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-semibold tracking-[0.14em] shrink-0"
                      style={{ color: "var(--project-accent-ink)" }}
                    >
                      {activeMeta.mark}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center: Project Details & Actions */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-5">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="font-display text-[clamp(2.5rem,3.6vw,3.35rem)] leading-none"
                    style={{ color: "var(--project-accent-ink)" }}
                  >
                    {activeProject.index}
                  </span>
                  <span
                    className="type-label px-2.5 py-1 border"
                    style={{
                      backgroundColor: "var(--project-accent-soft)",
                      borderColor: "var(--project-accent)",
                      color: "var(--project-accent-ink)",
                    }}
                  >
                    {activeMeta.tag}
                  </span>
                </div>
                <h3 className="type-card-title text-[var(--text-primary)]">
                  {activeProject.title}
                </h3>
                <p className="type-meta text-[var(--text-secondary)] mt-1.5">
                  {activeProject.subtitle}
                </p>
              </div>

              <p className="type-body text-[var(--text-secondary)] max-w-[54ch]">
                {activeProject.overview}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="type-tag px-2.5 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {activeProject.liveUrl ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ivory type-btn inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 px-4 py-2.5 group"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      className="btn-ivory type-btn inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 px-4 py-2.5 cursor-pointer"
                    >
                      <span>Inspect UI</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-obsidian type-btn inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 px-4 py-2.5"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedPanel((prev) => !prev)}
                  className="type-btn min-h-[40px] lg:min-h-0 py-2 lg:py-0.5 px-1 hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer transition-colors"
                  style={{ color: "var(--project-accent-ink)" }}
                >
                  {expandedPanel ? "Collapse Details" : "Expand Details"}
                </button>
              </div>
            </div>

            {/* Right: Taped Editorial Peeking Next Project Card */}
            <div className="hidden xl:block xl:col-span-2">
              <button
                type="button"
                data-project={nextProject.id}
                onClick={handleNext}
                aria-label={`Switch to ${nextProject.title}`}
                className={`group relative w-full text-left border p-3 pt-4 shadow-lg transition-colors duration-300 cursor-pointer ${
                  motionEnabled
                    ? "transition-all rotate-[1.5deg] hover:rotate-0 hover:-translate-y-1"
                    : ""
                }`}
                style={{
                  backgroundColor: "var(--project-mat-bg)",
                  borderColor: "var(--project-mat-border)",
                }}
              >
                {/* Decorative Top Paper Tape */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3.5 -rotate-2 opacity-85 shadow-xs"
                  style={{ backgroundColor: "var(--project-accent)" }}
                />

                {/* Accent Sheet Corner Underlay */}
                <div
                  aria-hidden="true"
                  className="editorial-halftone-dots absolute bottom-1 right-1 w-14 h-14 opacity-50 pointer-events-none"
                />

                <div
                  className="relative z-10 border overflow-hidden mb-3"
                  style={{
                    borderColor: "var(--project-mat-border)",
                    backgroundColor: "var(--project-mat-surface)",
                  }}
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden">
                    <Image
                      src={nextProject.image}
                      alt={`${nextProject.title} preview`}
                      fill
                      unoptimized={nextProject.image.endsWith(".svg")}
                      sizes="200px"
                      className={`object-cover object-center ${
                        motionEnabled
                          ? "transition-transform duration-300 group-hover:scale-[1.04]"
                          : ""
                      }`}
                    />
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="type-label"
                    style={{ color: "var(--project-accent-ink)" }}
                  >
                    NEXT / {nextProject.index}
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    style={{ color: "var(--project-accent-ink)" }}
                  />
                </div>
                <span
                  className="relative z-10 type-subheading text-sm line-clamp-1 mt-1 block"
                  style={{ color: "var(--project-mat-ink)" }}
                >
                  {nextProject.title}
                </span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Expandable Project Detail Panel (Accented by Active Project Identity) */}
        <AnimatePresence>
          {expandedPanel && (
            <motion.div
              data-project={activeProject.id}
              initial={
                motionEnabled ? { opacity: 0, height: 0 } : { opacity: 1 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={motionEnabled ? { opacity: 0, height: 0 } : { opacity: 0 }}
              transition={{ duration: motionEnabled ? 0.28 : 0.01 }}
              className="overflow-hidden"
            >
              <div
                className="mt-8 border bg-[var(--bg-card)] border-[var(--border-color)] border-t-[3px] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-color)]"
                style={{ borderTopColor: "var(--project-accent)" }}
              >
                <div className="p-4 sm:p-6">
                  <span
                    className="type-label block mb-2.5"
                    style={{ color: "var(--project-accent-ink)" }}
                  >
                    Problem Statement
                  </span>
                  <p className="type-body-sm text-[var(--text-primary)]">
                    {activeProject.problemStatement}
                  </p>
                </div>

                <div className="p-4 sm:p-6">
                  <span
                    className="type-label block mb-2.5"
                    style={{ color: "var(--project-accent-ink)" }}
                  >
                    Key Features
                  </span>
                  <ul className="space-y-2.5 type-body-sm text-[var(--text-primary)]">
                    {activeProject.keyFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="type-meta shrink-0 mt-0.5 tabular-nums font-medium"
                          style={{ color: "var(--project-accent-ink)" }}
                        >
                          0{i + 1}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 sm:p-6">
                  <span
                    className="type-label block mb-2.5"
                    style={{ color: "var(--project-accent-ink)" }}
                  >
                    My Contribution
                  </span>
                  <p className="type-body-sm text-[var(--text-primary)]">
                    {activeProject.contribution}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Additional Verified Project Shelf (All Cards Carry Editorial Framing & Identities) */}
        <div className="mt-10 pt-8 border-t border-[var(--border-color)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="type-label text-[var(--accent)] block">
                PROJECT SHELF
              </span>
              <h4 className="type-card-title text-[var(--text-primary)] mt-1">
                All Verified Builds
              </h4>
            </div>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 type-meta font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>More on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {projects.map((p, idx) => {
              const isSelected = idx === activeIndex;
              const isLast = idx === projects.length - 1;
              return (
                <button
                  key={p.id}
                  type="button"
                  data-project={p.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative text-left p-4 sm:p-5 border transition-colors duration-300 cursor-pointer flex flex-col justify-between ${
                    isLast ? "sm:col-span-2 lg:col-span-1" : ""
                  } ${
                    isSelected
                      ? `shadow-xl ${motionEnabled ? "transition-all -translate-y-0.5" : ""}`
                      : `bg-[var(--bg-card)] border-[var(--border-color)] ${motionEnabled ? "transition-all hover:-translate-y-0.5" : ""}`
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: "var(--project-mat-bg)",
                          borderColor: "var(--project-accent)",
                          boxShadow:
                            "0 0 0 1px var(--project-accent), 0 12px 26px rgba(0, 0, 0, 0.14)",
                        }
                      : undefined
                  }
                >
                  {/* Signature Project Color Top Accent Rule */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{ backgroundColor: "var(--project-accent)" }}
                  />

                  <div className="w-full">
                    <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                      <span
                        className="type-meta font-semibold"
                        style={{ color: "var(--project-accent-ink)" }}
                      >
                        {p.index}
                      </span>
                      <span
                        className="type-label truncate text-right"
                        style={{
                          color: isSelected
                            ? "var(--project-mat-muted)"
                            : "var(--text-subtle)",
                        }}
                      >
                        {p.category}
                      </span>
                    </div>

                    <div
                      className={
                        isLast
                          ? "sm:grid sm:grid-cols-[240px_1fr] sm:gap-5 sm:items-center lg:block"
                          : ""
                      }
                    >
                      {/* Framed Miniature Paper-Matted Preview */}
                      <div
                        className={`relative p-2 border mb-3.5 ${
                          isLast ? "sm:mb-0 lg:mb-3.5" : ""
                        } overflow-hidden`}
                        style={{
                          backgroundColor: "var(--project-mat-surface)",
                          borderColor: "var(--project-mat-border)",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="editorial-halftone-dots absolute inset-0 opacity-45 pointer-events-none"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-4 w-8 h-2 opacity-85"
                          style={{ backgroundColor: "var(--project-accent)" }}
                        />
                        <div
                          className="relative z-10 border overflow-hidden"
                          style={{
                            borderColor: "var(--project-mat-border)",
                            backgroundColor: "var(--project-mat-surface)",
                          }}
                        >
                          <div className="relative aspect-[3/2] w-full overflow-hidden">
                            <Image
                              src={p.image}
                              alt={`${p.title} editorial showcase`}
                              fill
                              unoptimized={p.image.endsWith(".svg")}
                              sizes="(max-width: 768px) 100vw, 400px"
                              className={`object-cover object-center ${
                                motionEnabled
                                  ? "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                  : ""
                              }`}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <div
                          className="type-card-subtitle-serif mb-1.5"
                          style={{
                            color: isSelected
                              ? "var(--project-mat-ink)"
                              : "var(--text-primary)",
                          }}
                        >
                          {p.title}
                        </div>
                        <p
                          className="text-[13px] leading-[1.55] line-clamp-2"
                          style={{
                            color: isSelected
                              ? "var(--project-mat-muted)"
                              : "var(--text-secondary)",
                          }}
                        >
                          {p.overview}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className="w-full mt-4 pt-3 border-t flex items-center justify-between gap-2 type-tag"
                    style={{
                      borderColor: isSelected
                        ? "var(--project-mat-border)"
                        : "var(--border-color)",
                      color: isSelected
                        ? "var(--project-mat-muted)"
                        : "var(--text-secondary)",
                    }}
                  >
                    <span className="truncate">
                      {p.technologies.slice(0, 3).join(" · ")}
                    </span>
                    {isSelected ? (
                      <span
                        className="shrink-0 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] font-medium"
                        style={{
                          backgroundColor: "var(--project-accent)",
                          color: "var(--project-accent-text)",
                        }}
                      >
                        Active
                      </span>
                    ) : (
                      <span
                        className="shrink-0 uppercase tracking-[0.08em] font-medium"
                        style={{ color: "var(--project-accent-ink)" }}
                      >
                        Select
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Category Marquee */}
        <div className="editorial-marquee-bar mt-10 border-y py-3">
          <Marquee items={projectCategoryMarquee} speed="slow" />
        </div>
      </div>

      {/* Interactive Screenshot Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionEnabled ? 0.2 : 0.01 }}
              onClick={() => setPreviewProject(null)}
              className="fixed inset-0 backdrop-blur-xs"
              style={{ backgroundColor: "var(--overlay-bg)" }}
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${previewProject.title} preview`}
              data-project={previewProject.id}
              initial={
                motionEnabled
                  ? { opacity: 0, scale: 0.98, y: 10 }
                  : { opacity: 1 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                motionEnabled
                  ? { opacity: 0, scale: 0.98, y: 10 }
                  : { opacity: 0 }
              }
              transition={{
                duration: motionEnabled ? 0.22 : 0.01,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-4xl xl:max-w-5xl bg-[var(--bg-secondary)] border border-[var(--border-color)] border-t-[3px] shadow-2xl my-auto max-h-[90dvh] flex flex-col overflow-hidden"
              style={{ borderTopColor: "var(--project-accent)" }}
            >
              <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[var(--border-color)]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="type-label"
                      style={{ color: "var(--project-accent-ink)" }}
                    >
                      PROJECT {previewProject.index} · {previewProject.category}
                    </span>
                  </div>
                  <h4 className="type-card-subtitle-serif text-[var(--text-primary)] mt-0.5">
                    {previewProject.title}
                  </h4>
                  <p className="type-meta text-[var(--text-secondary)]">
                    {previewProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close preview"
                  className="w-10 h-10 shrink-0 border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Modal Body for Mobile Landscape & Short Laptops */}
              <div className="flex-1 overflow-y-auto">
                {/* Paper-Matted Modal Editorial Frame */}
                <div
                  className="relative p-4 sm:p-6 overflow-hidden"
                  style={{ backgroundColor: "var(--project-mat-bg)" }}
                >
                  <div
                    aria-hidden="true"
                    className="editorial-halftone-dots absolute top-0 right-0 w-44 h-44 opacity-50 pointer-events-none"
                  />
                  <div
                    className="relative z-10 border shadow-xl overflow-hidden"
                    style={{
                      borderColor: "var(--project-mat-border)",
                      backgroundColor: "var(--project-mat-surface)",
                    }}
                  >
                    <div className="relative aspect-[3/2] max-h-[56dvh] w-full mx-auto">
                      <Image
                        src={previewProject.image}
                        alt={previewProject.title}
                        fill
                        unoptimized={previewProject.image.endsWith(".svg")}
                        sizes="(max-width: 1024px) 100vw, 1000px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-secondary)]">
                  <p className="type-body-sm text-[var(--text-secondary)] max-w-[60ch]">
                    {previewProject.contribution}
                  </p>
                  <div className="flex items-center gap-2.5">
                    {previewProject.githubUrl && (
                      <a
                        href={previewProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-obsidian type-btn inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 px-4 py-2"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {previewProject.liveUrl && (
                      <a
                        href={previewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ivory type-btn inline-flex items-center gap-1.5 min-h-[40px] lg:min-h-0 px-4 py-2"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
