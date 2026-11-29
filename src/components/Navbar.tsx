"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";
import { useTheme } from "@/context/ThemeContext";
import TableOfContents, { CHAPTERS } from "@/components/TableOfContents";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("opening");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const { motionEnabled, scrollTo } = useMotionPreference();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollPosition = window.scrollY + 180;

      for (const ch of CHAPTERS) {
        const id = ch.href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  const getNavLabel = (label: string) =>
    label.replace("The ", "").replace("Selected ", "");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full border-b border-[var(--border-color)] backdrop-blur-md transition-[padding,background-color,border-color] duration-200 ${
          isScrolled ? "py-3" : "py-4"
        }`}
        style={{ backgroundColor: "var(--header-blur-bg)" }}
      >
        <div className="w-full px-4 sm:px-8 lg:px-10 xl:px-14">
          <div className="flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] gap-3 xl:gap-4">
            {/* Left: Branding */}
            <div className="xl:justify-self-start flex items-center shrink-0">
              <a
                href="#opening"
                onClick={(e) => handleLinkClick(e, "#opening")}
                className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <span>{portfolioData.personal.name}</span>
                <span className="text-[var(--accent)] font-mono font-normal">
                  +
                </span>
              </a>
            </div>

            {/* Center: Eight Unnumbered Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-6 2xl:gap-8 xl:justify-self-center"
            >
              {CHAPTERS.map((ch) => {
                const id = ch.href.replace("#", "");
                const isActive = activeSection === id;
                const navLabel = getNavLabel(ch.label);
                return (
                  <a
                    key={ch.number}
                    href={ch.href}
                    onClick={(e) => handleLinkClick(e, ch.href)}
                    className={`relative py-1 type-nav transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-[var(--text-primary)] font-medium"
                        : "text-[var(--text-secondary)] font-normal hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {navLabel}
                    {isActive && (
                      <motion.span
                        layoutId={
                          motionEnabled ? "chapterUnderline" : undefined
                        }
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--accent)]"
                        transition={{
                          duration: 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Light/Dark Theme Toggle + Index Button + Mobile Toggle */}
            <div className="flex items-center justify-end gap-2 sm:gap-2.5 xl:justify-self-end shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
                }
                aria-pressed={theme === "light"}
                title={
                  theme === "dark"
                    ? "Dark Mode active — click for Light Mode"
                    : "Light Mode active — click for Dark Mode"
                }
                className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] lg:min-h-0 px-2.5 sm:px-3 py-1.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] type-label text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {theme === "light" ? (
                  <Sun className="w-3.5 h-3.5 text-[var(--accent)]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-[var(--accent)]" />
                )}
                <span className="hidden sm:inline">
                  {theme === "light" ? "Light" : "Dark"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTocOpen(true)}
                aria-label="Open Table of Contents"
                className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] lg:min-h-0 px-2.5 sm:px-3 py-1.5 border border-[var(--border-color)] bg-[var(--bg-secondary)] type-label text-[var(--text-primary)] hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)] hover:border-[var(--btn-primary-bg)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Index</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden w-10 h-10 border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent)] transition-colors cursor-pointer"
                aria-label={
                  mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside <header> so fixed backdrop covers full viewport) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionEnabled ? 0.18 : 0.01 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 backdrop-blur-xs z-40 lg:hidden"
              style={{ backgroundColor: "var(--overlay-bg)" }}
              aria-hidden="true"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={
                motionEnabled ? { opacity: 0, y: -8 } : { opacity: 1 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={motionEnabled ? { opacity: 0, y: -8 } : { opacity: 0 }}
              transition={{
                duration: motionEnabled ? 0.2 : 0.01,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed left-4 right-4 sm:left-8 sm:right-8 top-[76px] z-50 lg:hidden bg-[var(--bg-card)] border border-[var(--border-color)] p-3 sm:p-4 space-y-1 shadow-2xl max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
            >
              {CHAPTERS.map((ch) => {
                const id = ch.href.replace("#", "");
                const isActive = activeSection === id;
                const navLabel = getNavLabel(ch.label);
                return (
                  <a
                    key={ch.number}
                    href={ch.href}
                    onClick={(e) => handleLinkClick(e, ch.href)}
                    className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 type-nav transition-colors ${
                      isActive
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-medium"
                        : "text-[var(--text-secondary)] font-normal hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                    }`}
                  >
                    {navLabel}
                  </a>
                );
              })}
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <TableOfContents open={tocOpen} onClose={() => setTocOpen(false)} />
    </>
  );
}
