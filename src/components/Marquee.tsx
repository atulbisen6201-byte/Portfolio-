"use client";

import React from "react";
import { useMotionPreference } from "@/context/MotionContext";

interface MarqueeProps {
  items: string[];
  separator?: string;
  speed?: "slow" | "normal" | "fast";
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

export function Marquee({
  items,
  separator = "•",
  speed = "normal",
  reverse = false,
  className = "",
  itemClassName = "",
}: MarqueeProps) {
  const { motionEnabled } = useMotionPreference();

  const duration =
    speed === "slow" ? "42s" : speed === "fast" ? "20s" : "30s";

  // Repeat items inside each half-track so even short lists exceed wide viewports
  const repeatCount = Math.max(2, Math.ceil(10 / Math.max(items.length, 1)));
  const repeatedItems = Array.from({ length: repeatCount }, () => items).flat();

  return (
    <div
      className={`relative overflow-hidden select-none group ${className}`}
      aria-label="Scrolling ticker"
    >
      <div
        className={`marquee-track flex w-max items-center ${
          motionEnabled
            ? "animate-marquee group-hover:[animation-play-state:paused]"
            : ""
        }`}
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((half) => (
          <div
            key={half}
            aria-hidden={half === 1}
            className="flex items-center shrink-0"
          >
            {repeatedItems.map((item, idx) => (
              <React.Fragment key={`${half}-${idx}`}>
                <span className={`px-4 whitespace-nowrap ${itemClassName}`}>
                  {item}
                </span>
                <span className="opacity-35 text-xs">{separator}</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
