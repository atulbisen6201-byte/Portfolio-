"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface MotionContextValue {
  motionEnabled: boolean;
  toggleMotion: () => void;
  scrollTo: (target: string | number) => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  toggleMotion: () => {},
  scrollTo: () => {},
});

export function useMotionPreference() {
  return useContext(MotionContext);
}

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [userOverride, setUserOverride] = useState<boolean | null>(null);
  const motionEnabled = userOverride ?? !prefersReducedMotion;
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let refreshTimer: number | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer !== null) {
        window.clearTimeout(refreshTimer);
      }
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("orientationchange", scheduleRefresh);
    window.addEventListener("load", scheduleRefresh);

    const isCoarsePointer = window.matchMedia(
      "(hover: none) and (pointer: coarse)"
    ).matches;

    if (!motionEnabled || isCoarsePointer) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return () => {
        if (refreshTimer !== null) window.clearTimeout(refreshTimer);
        window.removeEventListener("orientationchange", scheduleRefresh);
        window.removeEventListener("load", scheduleRefresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      window.removeEventListener("orientationchange", scheduleRefresh);
      window.removeEventListener("load", scheduleRefresh);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motionEnabled]);

  const toggleMotion = useCallback(() => {
    setUserOverride((prev) => {
      const current = prev ?? !prefersReducedMotion;
      return !current;
    });
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (lenisRef.current && motionEnabled) {
        lenisRef.current.scrollTo(target, { offset: -76 });
        return;
      }

      const behavior: ScrollBehavior = motionEnabled ? "smooth" : "auto";
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
        return;
      }

      const el = document.querySelector(target);
      if (el) {
        const targetTop =
          el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, targetTop), behavior });
      }
    },
    [motionEnabled]
  );

  return (
    <MotionContext.Provider value={{ motionEnabled, toggleMotion, scrollTo }}>
      {children}
    </MotionContext.Provider>
  );
}
