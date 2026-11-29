"use client";

import React from "react";
import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, ChapterHeader } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

export default function Achievements() {
  const { achievements, achievementMarquee } = portfolioData;
  const primaryAward = achievements[0];
  const secondaryItems = achievements.slice(1);

  return (
    <section
      id="receipts"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-hidden scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <Reveal>
          <ChapterHeader
            chapter="CHAPTER 06 / THE RECEIPTS"
            title="Achievements"
            subtitle="Collectible milestone receipts reflecting verified competition awards and technical training."
          />
        </Reveal>

        {/* Primary Collectible Receipt Ticket Card */}
        {primaryAward && (
          <Reveal delay={0.06} className="mb-8">
            <div className="ticket-card p-4 sm:p-5 shadow-2xl">
              <span className="ticket-notch-left" aria-hidden="true" />
              <span className="ticket-notch-right" aria-hidden="true" />

              <div
                className="border border-dashed px-4 sm:px-10 py-6 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center"
                style={{ borderColor: "var(--contrast-border)" }}
              >
                <div className="md:col-span-3 flex items-center justify-center md:justify-start gap-4">
                  <div
                    className="w-20 h-20 rounded-full border flex flex-col items-center justify-center"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <Award className="w-5 h-5 mb-0.5" strokeWidth={1.5} />
                    <span className="font-editorial text-2xl font-normal leading-none">
                      {primaryAward.number}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 text-center md:text-left">
                  <div
                    className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2"
                    style={{ color: "var(--contrast-muted)" }}
                  >
                    <span className="type-label">
                      {primaryAward.category}
                    </span>
                    <span>·</span>
                    <span className="type-label">
                      {primaryAward.issuer}
                    </span>
                  </div>

                  <h3 className="type-card-title mb-2">
                    {primaryAward.title}
                  </h3>
                  <p
                    className="type-body max-w-[58ch] mx-auto md:mx-0"
                    style={{ color: "var(--contrast-muted)" }}
                  >
                    {primaryAward.description}
                  </p>
                </div>

                <div
                  className="md:col-span-2 flex md:justify-end justify-center md:border-l md:border-dashed md:pl-6"
                  style={{ borderColor: "var(--contrast-border)" }}
                >
                  <div
                    aria-hidden="true"
                    className="flex md:flex-col items-center gap-1 opacity-75"
                  >
                    {[18, 10, 22, 8, 16, 20, 10, 14, 22, 8, 16, 12].map(
                      (len, i) => (
                        <span
                          key={i}
                          className="block h-6 w-[2px] md:h-[3px] md:w-10"
                          style={{
                            backgroundColor: "var(--contrast-text)",
                            opacity: i % 3 === 0 ? 0.9 : 0.6,
                            transform: `scaleX(${0.7 + (len % 5) * 0.1})`,
                          }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Secondary Collectible Receipt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {secondaryItems.map((item, idx) => (
            <Reveal
              key={item.number}
              delay={0.1 + idx * 0.05}
              className="h-full border border-[var(--border-color)] bg-[var(--bg-card)] p-4 sm:p-6"
            >
              <div className="border border-dashed border-[var(--border-color)] p-4 sm:p-5 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="type-label text-[var(--accent)]">
                      RECEIPT #{item.number}
                    </span>
                    <span className="type-label text-[var(--text-secondary)]">
                      {item.category}
                    </span>
                  </div>

                  <h4 className="type-card-subtitle-serif text-[var(--text-primary)] mb-2">
                    {item.title}
                  </h4>
                  <p className="type-body-sm text-[var(--text-secondary)] max-w-[56ch]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-[var(--border-color)] flex flex-wrap items-center justify-between gap-2 type-label text-[var(--text-subtle)]">
                  <span>ISSUER: {item.issuer}</span>
                  <span className="text-[var(--accent)]">VERIFIED</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Animated Achievements Marquee */}
        <div className="editorial-marquee-bar border-y py-3">
          <Marquee items={achievementMarquee} speed="slow" />
        </div>
      </div>
    </section>
  );
}
