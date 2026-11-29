import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Anton,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { MotionProvider } from "@/context/MotionContext";
import { ThemeProvider } from "@/context/ThemeContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#151112" },
    { media: "(prefers-color-scheme: light)", color: "#E9DFC9" },
  ],
};

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — ${portfolioData.personal.shortRole}`,
  description: `${portfolioData.personal.name} is an ${portfolioData.personal.role} (${portfolioData.personal.secondaryRole}) from ${portfolioData.personal.location}, building responsive React, Next.js, and MERN stack web applications.`,
  keywords: [
    "Atul Bisen",
    "AI & Software Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "Computer Science Engineering",
    "React",
    "Next.js",
    "TypeScript",
    "MERN Stack",
    "Tailwind CSS",
    "CivicFix",
    "EV SmartNav",
    "Skillify",
    "Bhopal",
  ],
  authors: [{ name: portfolioData.personal.name }],
  creator: portfolioData.personal.name,
  openGraph: {
    title: `${portfolioData.personal.name} — ${portfolioData.personal.shortRole}`,
    description: portfolioData.personal.subheadline,
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${anton.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans antialiased">
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
