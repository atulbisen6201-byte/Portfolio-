"use client";

import React from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Reveal, ChapterHeader } from "@/components/Reveal";

export default function Experience() {
  const { timeline } = portfolioData;

  return (
    <section
      id="experience"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-primary)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <Reveal>
          <ChapterHeader
            chapter="CHAPTER 05 / EXPERIENCE"
            title="Experience & Education"
            subtitle="Verified MERN stack industry experience, academic progression in Data Science, and team project contributions."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Numbered Vertical Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-color)] space-y-6 sm:space-y-8 ml-1.5 sm:ml-2">
              {timeline.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 0.06} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29.5px] sm:-left-[45.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
                  />

                  <div className="border border-[var(--border-color)] bg-[var(--bg-card)] p-4 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-4 border-b border-[var(--border-color)]">
                      <div className="flex items-center gap-3">
                        <span className="type-meta font-medium text-[var(--accent)] tabular-nums">
                          {item.index}
                        </span>
                        <span className="type-label px-2 py-0.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)]">
                          {item.tag}
                        </span>
                      </div>
                      <span className="type-meta font-medium text-[var(--text-primary)] tabular-nums">
                        {item.timeline}
                      </span>
                    </div>

                    <h3 className="type-card-subtitle-serif text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="type-meta text-[var(--text-secondary)] mt-1.5">
                      {item.subtitle}
                    </p>
                    <p className="type-body text-[var(--text-primary)] max-w-[65ch] mt-3">
                      {item.description}
                    </p>

                    {item.bullets && (
                      <ul className="mt-4 pt-4 border-t border-[var(--border-color)] space-y-2.5">
                        {item.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 type-body-sm text-[var(--text-secondary)] max-w-[62ch]"
                          >
                            <span className="type-meta text-[var(--accent)] shrink-0 mt-0.5 tabular-nums">
                              0{bIdx + 1}
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Tilted Taped Polaroid Frame */}
          <Reveal delay={0.12} className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="experience-polaroid relative w-full max-w-[272px] sm:max-w-xs mx-auto bg-[#F5EEDF] text-[#171512] p-3 pb-8 shadow-2xl border border-[#C7BBA6]/60 rotate-2 transition-transform duration-300 hover:rotate-0">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-8 w-14 h-5 bg-[var(--accent)]/60 -rotate-12 shadow-xs"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 right-6 w-14 h-5 bg-[var(--accent)]/60 -rotate-6 shadow-xs"
              />
              <div className="relative aspect-[4/3] w-full bg-[#151112] overflow-hidden">
                <Image
                  src="/images/developer-workspace-dual.jpg"
                  alt="Atul Bisen developer workspace with dual monitors and coding setup"
                  fill
                  sizes="(max-width: 640px) 272px, 320px"
                  className="object-cover object-[8%_50%]"
                />
              </div>
              <p className="type-meta text-[#171512]/85 mt-3 px-1">
                ATUL BISEN — DEVELOPER WORKSPACE
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
