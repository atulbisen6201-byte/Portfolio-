"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useMotionPreference } from "@/context/MotionContext";
import { Reveal } from "@/components/Reveal";

export default function Contact() {
  const { personal, socials } = portfolioData;
  const { motionEnabled } = useMotionPreference();

  const [copied, setCopied] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [activationRequired, setActivationRequired] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = socials.email;
    }
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("loading");
    setErrorMessage("");
    setActivationRequired(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || "Portfolio Contact",
          message: formData.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success === true) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      }

      if (data?.needsActivation) {
        setSubmitStatus("error");
        setActivationRequired(true);
        setErrorMessage(
          "Action Required: FormSubmit has sent an activation link to atulbisen6201@gmail.com. Please open Gmail, click 'Activate Form', then re-submit."
        );
        return;
      }

      setSubmitStatus("error");
      setErrorMessage(
        data?.message ||
          "Could not deliver email. Please check your network and try again."
      );
    } catch (err: unknown) {
      setSubmitStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Network error occurred. Please try again."
      );
    }
  };

  const socialPanels = [
    {
      index: "01",
      label: "CODE REPOSITORIES",
      platform: "GITHUB",
      handle: "github.com/atulbisen6201-byte",
      href: socials.github,
    },
    {
      index: "02",
      label: "PROFESSIONAL NETWORK",
      platform: "LINKEDIN",
      handle: "linkedin.com/in/atulbisen01",
      href: socials.linkedin,
    },
    {
      index: "03",
      label: "SOCIAL & UPDATES",
      platform: "INSTAGRAM",
      handle: "instagram.com/atulbisen_08",
      href: socials.instagram,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-20 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-hidden scroll-mt-20 transition-colors duration-300"
    >
      {/* Subtle Architectural Halftone Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div className="editorial-halftone-dots absolute top-8 right-0 w-72 h-72 opacity-60" />
        <div className="relative w-full h-full opacity-[0.05]">
          <Image
            src={personal.deskVisualUrl}
            alt=""
            fill
            sizes="100vw"
            className="editorial-photo-img object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Oversized Background Chapter Number */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-6 right-6 sm:right-8 lg:right-14 font-display text-[clamp(5.5rem,8vw,7.5rem)] leading-none"
          style={{ color: "var(--watermark-color)" }}
        >
          08
        </span>

        {/* Top Chapter Eyebrow */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 sm:mb-10 border-b border-[var(--border-color)]">
            <span className="type-label text-[var(--accent)]">
              CHAPTER 08 / CONTACT
            </span>
            <span className="inline-flex items-center gap-2 type-label text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span>{personal.status}</span>
            </span>
          </div>
        </Reveal>

        {/* Main Editorial Contact Composition */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
            {/* Left Side: Short Personal Invitation in Elegant Serif */}
            <div className="lg:col-span-4 space-y-4">
              <p className="type-lead-serif text-[var(--text-primary)] max-w-[26ch]">
                Have a frontend role, web product, or collaboration in mind?{" "}
                <span className="italic text-[var(--accent)]">
                  Let&apos;s build it together.
                </span>
              </p>
              <p className="type-body-sm text-[var(--text-secondary)] max-w-[42ch]">
                Based in {personal.location}. Always open to thoughtful engineering
                conversations and opportunities.
              </p>
            </div>

            {/* Right / Main Area: Oversized Condensed Email + Animated Underline + CTAs */}
            <div className="lg:col-span-8 flex flex-col items-start lg:items-end text-left lg:text-right">
              <span className="type-label text-[var(--text-subtle)] mb-3">
                DIRECT ELECTRONIC MAIL
              </span>

              <a
                href={socials.email}
                className="group relative inline-block max-w-full pb-2.5 mb-7"
              >
                <span className="font-display text-[clamp(1.2rem,4.1vw,4.05rem)] uppercase tracking-[0.02em] text-[var(--text-primary)] leading-[0.94] break-words transition-colors duration-200 group-hover:text-[var(--accent)]">
                  {personal.email}
                </span>

                {/* Brick-Red / Muted-Burgundy Underline with Smooth Hover Sweep */}
                <span
                  aria-hidden="true"
                  className="block h-[4px] w-full bg-[var(--accent)] mt-2 origin-left transition-transform duration-300 ease-out group-hover:scale-x-[1.02] sm:group-hover:scale-x-105"
                />
                <span
                  aria-hidden="true"
                  className={`block h-[2px] w-full bg-[var(--accent-secondary)] mt-1 origin-right transition-transform duration-500 ease-out ${
                    motionEnabled
                      ? "scale-x-0 group-hover:scale-x-100"
                      : "scale-x-100"
                  }`}
                />
              </a>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="btn-ivory type-btn inline-flex items-center gap-2 px-6 py-3.5 cursor-pointer group"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-obsidian type-btn inline-flex items-center gap-2 px-6 py-3.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="w-3.5 h-3.5 text-[var(--accent)]"
                        strokeWidth={1.5}
                      />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Wide Horizontal Editorial Social Panels */}
        <Reveal delay={0.1}>
          <div className="border-t border-[var(--border-color)] divide-y divide-[var(--border-color)] border-b">
            {socialPanels.map((panel) => (
              <a
                key={panel.platform}
                href={panel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 sm:py-6 px-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-card)] transition-colors duration-200"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <span className="type-meta font-medium text-[var(--accent)] tabular-nums shrink-0">
                    {panel.index}
                  </span>
                  <div className="min-w-0">
                    <span className="type-label text-[var(--text-subtle)] block mb-0.5">
                      {panel.label}
                    </span>
                    <span className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-[0.04em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors block">
                      {panel.platform}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 min-w-0">
                  <span className="type-meta text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors truncate">
                    {panel.handle}
                  </span>
                  <span className="w-9 h-9 border border-[var(--border-color)] bg-[var(--bg-primary)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--btn-primary-hover-text)] flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Direct Message Modal (Preserved FormSubmit /api/contact integration) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionEnabled ? 0.18 : 0.01 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 backdrop-blur-xs"
              style={{ backgroundColor: "var(--overlay-bg)" }}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Start a project or send a message"
              initial={
                motionEnabled
                  ? { opacity: 0, scale: 0.97, y: 10 }
                  : { opacity: 1 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                motionEnabled
                  ? { opacity: 0, scale: 0.97, y: 10 }
                  : { opacity: 0 }
              }
              transition={{
                duration: motionEnabled ? 0.2 : 0.01,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-lg bg-[var(--bg-card)] border border-[var(--border-color)] p-6 sm:p-8 shadow-2xl my-auto"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 border border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6 pr-12">
                <span className="type-label text-[var(--accent)] block mb-1">
                  Direct Channel
                </span>
                <h3 className="type-card-title text-[var(--text-primary)]">
                  Start a Project
                </h3>
                <p className="type-body-sm text-[var(--text-secondary)] mt-1">
                  Delivered directly to {personal.email}.
                </p>
              </div>

              {submitStatus === "success" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-11 h-11 bg-[var(--accent)]/15 border border-[var(--accent)]/40 flex items-center justify-center text-[var(--accent)] mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="type-subheading text-[var(--text-primary)]">
                      Message Delivered
                    </h4>
                    <p className="type-body-sm text-[var(--text-secondary)] mt-1">
                      Thank you for reaching out. I will respond shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setSubmitStatus("idle");
                    }}
                    className="btn-ivory type-btn px-5 py-2.5 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {submitStatus === "error" && (
                    <div
                      className={`p-3 border flex items-start gap-2.5 text-xs leading-relaxed ${
                        activationRequired
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-200"
                          : "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={handleFormChange}
                      disabled={submitStatus === "loading"}
                      className="w-full editorial-input px-3.5 py-2.5 text-base sm:text-sm placeholder:text-[var(--text-subtle)] disabled:opacity-50"
                    />
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="Your Email *"
                      value={formData.email}
                      onChange={handleFormChange}
                      disabled={submitStatus === "loading"}
                      className="w-full editorial-input px-3.5 py-2.5 text-base sm:text-sm placeholder:text-[var(--text-subtle)] disabled:opacity-50"
                    />
                  </div>

                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject (Optional)"
                    value={formData.subject}
                    onChange={handleFormChange}
                    disabled={submitStatus === "loading"}
                    className="w-full editorial-input px-3.5 py-2.5 text-base sm:text-sm placeholder:text-[var(--text-subtle)] disabled:opacity-50"
                  />

                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Your Message *"
                    value={formData.message}
                    onChange={handleFormChange}
                    disabled={submitStatus === "loading"}
                    className="w-full editorial-input p-3.5 text-base sm:text-sm placeholder:text-[var(--text-subtle)] resize-none disabled:opacity-50"
                  />

                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className="btn-ivory type-btn w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {submitStatus === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
