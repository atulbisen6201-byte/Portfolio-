"use client";

import React from "react";
import { Monitor, Atom, Layers, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, ChapterHeader } from "@/components/Reveal";

function getServiceIcon(id: string) {
  const cls = "w-5 h-5 text-[var(--accent)]";
  switch (id) {
    case "frontend":
      return <Monitor className={cls} strokeWidth={1.5} />;
    case "react":
      return <Atom className={cls} strokeWidth={1.5} />;
    case "responsive":
      return <Layers className={cls} strokeWidth={1.5} />;
    default:
      return <Code2 className={cls} strokeWidth={1.5} />;
  }
}

export default function WhatIDo() {
  const { whatIDo } = portfolioData;

  return (
    <section
      id="services"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-primary)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <Reveal>
          <ChapterHeader
            chapter="CHAPTER 07 / SERVICES"
            title="What I Do"
            subtitle="Four focused engineering capabilities backed by real project deliverables and production stack experience."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {whatIDo.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.06}
              className="h-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent)] transition-colors p-5 sm:p-7 lg:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[var(--border-color)]">
                  <div className="flex items-center gap-3">
                    <span className="type-meta font-medium text-[var(--accent)] tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-9 h-9 bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center">
                      {getServiceIcon(service.id)}
                    </div>
                  </div>
                  <span className="type-label text-[var(--text-subtle)]">
                    Deliverable
                  </span>
                </div>

                <h3 className="type-card-title text-[var(--text-primary)] mb-3">
                  {service.title}
                </h3>

                <p className="type-body text-[var(--text-secondary)] max-w-[56ch] mb-6">
                  {service.description}
                </p>

                {/* What I Can Deliver */}
                <div className="mb-6">
                  <span className="type-label text-[var(--text-subtle)] block mb-2.5">
                    What I Deliver
                  </span>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 type-body-sm text-[var(--text-primary)]"
                      >
                        <span className="type-meta text-[var(--accent)] shrink-0 mt-0.5 tabular-nums">
                          0{dIdx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Proof & Technologies */}
              <div className="pt-5 border-t border-[var(--border-color)] space-y-3">
                <div className="type-meta text-[var(--text-secondary)]">
                  <span className="text-[var(--text-subtle)]">Proof: </span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {service.projectProof}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="type-tag px-2.5 py-1 bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
