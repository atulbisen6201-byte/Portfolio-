"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotionPreference } from "@/context/MotionContext";

interface RevealProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  id,
  children,
  className = "",
  delay = 0,
  y = 18,
}: RevealProps) {
  const { motionEnabled } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!motionEnabled || visible) return;

    const el = ref.current;
    if (!el) return;

    const revealIfInOrAboveView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    const rafId = requestAnimationFrame(() => {
      revealIfInOrAboveView();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "120px 0px" }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (revealIfInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [motionEnabled, visible]);

  if (!motionEnabled) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      id={id}
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.45, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ChapterHeader({
  chapter,
  title,
  subtitle,
  rightSlot,
}: {
  chapter: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}) {
  const chapterNum = chapter.match(/\d{2}/)?.[0];

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end mb-8 sm:mb-12">
      {chapterNum && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-8 right-0 font-display text-[clamp(5.5rem,8vw,7.5rem)] leading-none"
          style={{ color: "var(--watermark-color)" }}
        >
          {chapterNum}
        </span>
      )}

      <div className="lg:col-span-6 relative z-10">
        <span className="type-label text-[var(--accent)] block mb-3">
          {chapter}
        </span>
        <h2 className="type-section-heading text-[var(--text-primary)]">
          {title}
        </h2>
      </div>

      {subtitle && (
        <div className="lg:col-span-4 relative z-10">
          <p className="type-body-sm text-[var(--text-secondary)] max-w-[46ch]">
            {subtitle}
          </p>
        </div>
      )}

      {rightSlot && (
        <div className="lg:col-span-2 flex lg:justify-end relative z-10">
          {rightSlot}
        </div>
      )}
    </div>
  );
}
