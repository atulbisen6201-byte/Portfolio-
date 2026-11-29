"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Layout, Globe, Database, Terminal } from "lucide-react";
import { portfolioData, StackLayerName } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";
import { useMotionPreference } from "@/context/MotionContext";
import { Reveal, ChapterHeader } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

gsap.registerPlugin(ScrollTrigger);

function getLayerIcon(layer: StackLayerName) {
  const cls = "w-5 h-5";
  switch (layer) {
    case "Languages":
      return <Code2 className={cls} strokeWidth={1.5} />;
    case "Interface":
      return <Layout className={cls} strokeWidth={1.5} />;
    case "API":
      return <Globe className={cls} strokeWidth={1.5} />;
    case "Data":
      return <Database className={cls} strokeWidth={1.5} />;
    case "Tools & Deployment":
      return <Terminal className={cls} strokeWidth={1.5} />;
  }
}

export default function Skills() {
  const { stackLayers, techMarquee } = portfolioData;
  const [activeLayer, setActiveLayer] = useState<StackLayerName>("Interface");
  const { motionEnabled } = useMotionPreference();
  const stackGridRef = useRef<HTMLDivElement>(null);

  const selectedLayer =
    stackLayers.find((l) => l.layer === activeLayer) ?? stackLayers[1];

  useEffect(() => {
    if (!motionEnabled || !stackGridRef.current) return;

    const container = stackGridRef.current;
    const mm = gsap.matchMedia(container);

    mm.add("(min-width: 768px)", () => {
      const cards = container.querySelectorAll(".stack-layer-card");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            once: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      const cards = container.querySelectorAll(".stack-layer-card");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { y: 14 },
        {
          y: 0,
          duration: 0.4,
          stagger: 0.06,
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
      id="stack"
      className="py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-primary)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        <Reveal>
          <ChapterHeader
            chapter="CHAPTER 03 / STACK"
            title="The Stack"
            subtitle="Five architectural layers—from core languages and React interfaces to REST APIs, relational data, and deployment tools."
          />
        </Reveal>

        {/* 5 Interactive Layered Panels */}
        <div
          ref={stackGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-4 lg:px-2 xl:gap-3 xl:px-3 items-stretch mb-8"
        >
          {stackLayers.map((layer, idx) => {
            const isContrast = layer.variant === "ivory";
            const isSelected = activeLayer === layer.layer;
            const isLast = idx === stackLayers.length - 1;
            const spanClass = isLast
              ? "sm:col-span-2 lg:col-span-3 xl:col-span-1"
              : idx >= 3
              ? "lg:col-span-3 xl:col-span-1"
              : "lg:col-span-2 xl:col-span-1";

            return (
              <button
                key={layer.layer}
                type="button"
                onClick={() => setActiveLayer(layer.layer)}
                className={`stack-layer-card group relative text-left p-5 xl:p-6 ${
                  isLast
                    ? "min-h-[200px] sm:min-h-[168px] xl:min-h-[228px]"
                    : "min-h-[212px] sm:min-h-[228px]"
                } flex flex-col justify-between transition-all duration-300 cursor-pointer border lg:-skew-x-2 xl:-skew-x-3 hover:-translate-y-1 ${spanClass} ${
                  isContrast
                    ? "bg-[var(--contrast-bg)] text-[var(--contrast-text)] border-[var(--contrast-bg)]"
                    : "bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-color)] hover:border-[var(--accent)]"
                } ${
                  isSelected
                    ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg-primary)]"
                    : ""
                }`}
              >
                <div className="lg:skew-x-2 xl:skew-x-3 flex items-center justify-between mb-5">
                  <span
                    className={
                      isContrast
                        ? "text-[var(--contrast-text)]"
                        : "text-[var(--accent)]"
                    }
                  >
                    {getLayerIcon(layer.layer)}
                  </span>
                  <span
                    className="font-display text-[1.75rem] leading-none"
                    style={{
                      color: isContrast
                        ? "var(--contrast-muted)"
                        : "var(--accent)",
                    }}
                  >
                    {layer.index}
                  </span>
                </div>

                <div className="lg:skew-x-2 xl:skew-x-3 space-y-2.5">
                  <h3 className="type-card-subtitle-serif">
                    {layer.layer}
                  </h3>
                  <p
                    className="text-[13px] leading-[1.55]"
                    style={{
                      color: isContrast
                        ? "var(--contrast-muted)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {layer.explanation}
                  </p>
                  <div
                    className="pt-2.5 border-t type-tag"
                    style={{
                      borderColor: isContrast
                        ? "var(--contrast-border)"
                        : "var(--border-color)",
                    }}
                  >
                    {layer.technologies.join(", ")}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Layer Inspector Drawer */}
        <Reveal delay={0.08}>
          <div className="border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 sm:p-6 mb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-color)]">
              <div>
                <span className="type-label text-[var(--accent)] block">
                  Layer {selectedLayer.index} · {selectedLayer.layer}
                </span>
                <span className="type-body-sm text-[var(--text-secondary)] mt-1.5 block">
                  Applied in:{" "}
                  <strong className="font-medium text-[var(--text-primary)]">
                    {selectedLayer.usedIn}
                  </strong>
                </span>
              </div>
              <span className="type-label text-[var(--text-subtle)]">
                Select any layer above
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                selectedLayer.details.length === 2
                  ? "sm:grid-cols-2"
                  : selectedLayer.details.length === 3
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {selectedLayer.details.map((item) => (
                <div
                  key={item.name}
                  className="p-4 bg-[var(--bg-card)] border border-[var(--border-color)] flex items-start gap-3"
                >
                  <div className="w-8 h-8 bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center shrink-0">
                    <TechIcon
                      name={item.name}
                      className="w-4 h-4 text-[var(--accent)]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="type-subheading text-sm text-[var(--text-primary)]">
                      {item.name}
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] mt-1 leading-[1.5]">
                      {item.context}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Continuous Technology Marquee */}
        <div className="editorial-marquee-bar border-y py-3">
          <Marquee items={techMarquee} speed="normal" />
        </div>
      </div>
    </section>
  );
}
