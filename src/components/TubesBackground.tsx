"use client";

import React, { useEffect, useRef } from "react";
import type { TubesApp } from "@/libs/tubes1";

// Black + Platinum Silver aesthetic with subtle neon accents
const COLOR_PALETTES = [
  // 1. Signature Platinum & Ice Neon (Portfolio Default)
  {
    tubes: ["#FFFFFF", "#F3F4F6", "#E5E7EB", "#D1D5DB", "#9CA3AF", "#64748B"],
    lights: ["#38BDF8", "#818CF8", "#A78BFA", "#34D399"],
  },
  // 2. Neon Cyan & Deep Azure
  {
    tubes: ["#00F0FF", "#38BDF8", "#0284C7", "#E0F2FE", "#0EA5E9"],
    lights: ["#00F0FF", "#38BDF8", "#818CF8", "#0EA5E9"],
  },
  // 3. Cyber Purple & Radiant Magenta
  {
    tubes: ["#C084FC", "#A855F7", "#7E22CE", "#F472B6", "#E879F9"],
    lights: ["#A855F7", "#EC4899", "#8B5CF6", "#D946EF"],
  },
  // 4. Emerald & Mint Matrix Glow
  {
    tubes: ["#34D399", "#10B981", "#059669", "#A7F3D0", "#6EE7B7"],
    lights: ["#10B981", "#34D399", "#06D6A0", "#6EE7B7"],
  },
  // 5. Electric Amber & Crimson Glow
  {
    tubes: ["#FBBF24", "#F59E0B", "#F97316", "#EF4444", "#F43F5E"],
    lights: ["#F59E0B", "#F97316", "#EF4444", "#EC4899"],
  },
  // 6. Aurora Borealis (Teal & Violet)
  {
    tubes: ["#2DD4BF", "#38BDF8", "#818CF8", "#C084FC", "#E879F9"],
    lights: ["#00F5D4", "#7B2CBF", "#00BBF9", "#F15BB5"],
  },
  // 7. Platinum Silver & Titanium Gold
  {
    tubes: ["#F8FAFC", "#E2E8F0", "#CBD5E1", "#FDE047", "#FACC15"],
    lights: ["#FBBF24", "#E2E8F0", "#60A5FA", "#D1D5DB"],
  },
  // 8. Deep Neon Violet & Cyan
  {
    tubes: ["#818CF8", "#6366F1", "#38BDF8", "#4F46E5", "#A5B4FC"],
    lights: ["#6366F1", "#38BDF8", "#818CF8", "#00F0FF"],
  },
];

function generateRandomNeonPalette() {
  const baseHue = Math.floor(Math.random() * 360);
  const hueSpread = 40 + Math.floor(Math.random() * 60);

  const tubes = [0, 1, 2, 3, 4].map((i) => {
    const h = (baseHue + i * (hueSpread / 4)) % 360;
    const s = 70 + Math.floor(Math.random() * 25);
    const l = 55 + Math.floor(Math.random() * 25);
    return `hsl(${h}, ${s}%, ${l}%)`;
  });

  const lights = [0, 1, 2, 3].map((i) => {
    const h = (baseHue + 180 + i * 40) % 360;
    return `hsl(${h}, 90%, 60%)`;
  });

  return { tubes, lights };
}

export default function TubesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const appRef = useRef<TubesApp | null>(null);

  useEffect(() => {
    let isMounted = true;
    let app: TubesApp | null = null;
    let cleanupListeners: (() => void) | null = null;

    async function init() {
      if (!canvasRef.current || !isMounted) return;

      try {
        const createTubes = (await import("@/libs/tubes1")).default;
        if (!isMounted || !canvasRef.current) return;

        const initialPalette = COLOR_PALETTES[0];

        app = createTubes(canvasRef.current, {
          bloom: {
            threshold: 0,
            strength: 1.25,
            radius: 0.45,
          },
          tubes: {
            count: 15,
            minRadius: 0.006,
            maxRadius: 0.045,
            minTubularSegments: 32,
            maxTubularSegments: 128,
            material: {
              metalness: 0.95,
              roughness: 0.2,
            },
            lerp: 0.42,
            noise: 0.04,
            colors: initialPalette.tubes,
            lights: {
              intensity: 220,
              colors: initialPalette.lights,
            },
          },
        });

        appRef.current = app;

        // Smooth click / pointerdown to randomize tube and light colors
        let currentPaletteIndex = 0;
        const handlePointerDown = (e: MouseEvent | PointerEvent) => {
          const target = e.target as HTMLElement | null;
          // Avoid triggering when user interacts with navigation, buttons, links, or form elements
          if (target?.closest("header, nav, button, a, input, textarea, select, [role='button']")) {
            return;
          }

          if (!app) return;

          currentPaletteIndex =
            (currentPaletteIndex + 1) % (COLOR_PALETTES.length + 4);

          let nextPalette;
          if (currentPaletteIndex < COLOR_PALETTES.length) {
            nextPalette = COLOR_PALETTES[currentPaletteIndex];
          } else {
            nextPalette = generateRandomNeonPalette();
          }

          app.tubes.setColors(nextPalette.tubes);
          app.tubes.setLightsColors(nextPalette.lights);
        };

        window.addEventListener("pointerdown", handlePointerDown, {
          passive: true,
        });

        cleanupListeners = () => {
          window.removeEventListener("pointerdown", handlePointerDown);
        };
      } catch (err) {
        console.error("Failed to initialize Tubes 3D Background:", err);
      }
    }

    init();

    return () => {
      isMounted = false;
      if (cleanupListeners) {
        cleanupListeners();
      }
      if (app) {
        app.dispose();
        appRef.current = null;
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#0E1118]"
      aria-hidden="true"
    >
      {/* 3D Tubes Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Subtle Contrast & Vignette Overlay to ensure text readability */}
      <div
        className="absolute inset-0 bg-[#0E1118]/40 backdrop-contrast-105 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(14,17,24,0.15) 0%, rgba(14,17,24,0.7) 100%)",
        }}
      />

      {/* Subtle Technical Grid Overlay for signature portfolio aesthetic */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}

