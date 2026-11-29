/**
 * PORTFOLIO DATA CONFIGURATION
 * -------------------------------------------------------------
 * Grounded 100% in Atul Bisen's verified resume and GitHub repositories.
 * No invented experience, certifications, metrics, or achievements.
 */

export type StackLayerName =
  | "Languages"
  | "Interface"
  | "API"
  | "Data"
  | "Tools & Deployment";

export interface StackLayer {
  layer: StackLayerName;
  index: string;
  variant: "dark" | "ivory";
  explanation: string;
  usedIn: string;
  technologies: string[];
  details: Array<{
    name: string;
    context: string;
  }>;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  overview: string;
  problemStatement: string;
  keyFeatures: string[];
  technologies: string[];
  contribution: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceRecord {
  index: string;
  timeline: string;
  title: string;
  subtitle: string;
  description: string;
  bullets?: string[];
  tag: string;
}

export interface AchievementRecord {
  number: string;
  title: string;
  category: string;
  issuer: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  projectProof: string;
  technologies: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    role: string;
    secondaryRole: string;
    shortRole: string;
    headline: string;
    subheadline: string;
    location: string;
    institute: string;
    degreeShort: string;
    email: string;
    phone: string;
    heroVisualUrl: string;
    deskVisualUrl: string;
    resumeUrl: string;
    status: string;
  };
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
  };
  statusMarquee: string[];
  techMarquee: string[];
  projectCategoryMarquee: string[];
  achievementMarquee: string[];
  journeySteps: JourneyStep[];
  whatIDo: ServiceItem[];
  stackLayers: StackLayer[];
  projects: ProjectItem[];
  timeline: ExperienceRecord[];
  achievements: AchievementRecord[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Atul Bisen",
    firstName: "Atul",
    lastName: "Bisen",
    role: "AI & Software Developer",
    secondaryRole: "Full Stack Developer & Frontend Developer",
    shortRole: "AI & Software Developer",
    headline:
      "Building clean, responsive, and user-focused web applications with modern frontend and full-stack technologies.",
    subheadline:
      "B.Tech CSE (Data Science) undergraduate at Oriental Institute of Science and Technology, Bhopal, with hands-on MERN stack experience.",
    location: "Bhopal, India",
    institute: "Oriental Institute of Science and Technology, Bhopal",
    degreeShort: "B.Tech CSE (Data Science)",
    email: "atulbisen6201@gmail.com",
    phone: "+91 6260466201",
    heroVisualUrl: "/images/hero-editorial-portrait.jpg",
    deskVisualUrl: "/images/desk-editorial.jpg",
    resumeUrl: "/Atul_Bisen_AskGalore_AI_Developer_Liberation_Sans.pdf",
    status: "Open to Frontend & Full-Stack Roles",
  },

  socials: {
    github: "https://github.com/atulbisen6201-byte",
    linkedin: "https://www.linkedin.com/in/atulbisen01/",
    instagram: "https://www.instagram.com/atulbisen_08",
    email: "mailto:atulbisen6201@gmail.com",
  },

  statusMarquee: [
    "VOLUME 01 · DIGITAL PORTFOLIO",
    "BHOPAL, INDIA",
    "OIST BHOPAL · B.TECH CSE (DATA SCIENCE)",
    "OPEN TO FRONTEND & FULL-STACK ROLES",
    "MERN STACK DEVELOPER",
  ],

  techMarquee: [
    "REACT.JS",
    "NEXT.JS",
    "TYPESCRIPT",
    "JAVASCRIPT (ES6+)",
    "TAILWIND CSS",
    "NODE.JS",
    "EXPRESS.JS",
    "POSTGRESQL",
    "MONGODB",
    "GOOGLE GEMINI AI",
    "VITE",
    "GIT & GITHUB",
  ],

  projectCategoryMarquee: [
    "FULL-STACK WEB APPLICATIONS",
    "CIVIC INFRASTRUCTURE SYSTEMS",
    "EV ROUTE & CHARGING NAVIGATION",
    "AI CAREER & LEARNING PLATFORMS",
    "REACT & NEXT.JS INTERFACES",
    "POSTGRESQL & EXPRESS APIS",
  ],

  achievementMarquee: [
    "WINNER — COLLEGE-LEVEL CODING COMPETITION",
    "6 MONTHS MERN STACK DEVELOPER @ VIJAYA MAINFRAME TECHNOLOGIES",
    "7.89 CGPA — B.TECH CSE (DATA SCIENCE)",
    "DSA & GENERATIVE AI TECHNICAL WORKSHOPS",
  ],

  journeySteps: [
    {
      number: "01",
      title: "Foundations in Computer Science",
      description:
        "Started with core programming in C, C++, and Python, building problem-solving habits around data structures and algorithms.",
    },
    {
      number: "02",
      title: "OIST Bhopal & Data Science",
      description:
        "Pursuing B.Tech in Computer Science Engineering (Data Science) at Oriental Institute of Science & Technology, Bhopal (7.89 CGPA).",
    },
    {
      number: "03",
      title: "Frontend & Web Development",
      description:
        "Moved into modern web engineering—mastering semantic HTML5, CSS3, Tailwind CSS, JavaScript, TypeScript, React 18, and Next.js.",
    },
    {
      number: "04",
      title: "Building Real-World Projects",
      description:
        "Built and shipped CivicFix, EV SmartNav, and Skillify—solving civic tracking, EV routing, and AI career guidance problems.",
    },
    {
      number: "05",
      title: "Team Collaboration & Industry Work",
      description:
        "Worked 6 months as a MERN Stack Developer at Vijaya Mainframe Technologies, collaborating on enterprise ERP/CRM dashboards and REST APIs.",
    },
    {
      number: "06",
      title: "Current Learning Focus",
      description:
        "Deepening frontend architecture, accessible UI systems, Next.js App Router performance, and practical AI-assisted web workflows.",
    },
  ],

  whatIDo: [
    {
      number: "01",
      id: "frontend",
      title: "Frontend Development",
      description:
        "Building structured, accessible, and maintainable web interfaces with clean typographic hierarchy and modern browser standards.",
      deliverables: [
        "Semantic HTML5 & TypeScript UI",
        "Design-system consistent components",
        "Performance-conscious client rendering",
      ],
      projectProof: "CivicFix, Skillify, Portfolio",
      technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
    },
    {
      number: "02",
      id: "react",
      title: "React Development",
      description:
        "Architecting modular, reusable React 18 & Next.js components for interactive dashboards, forms, and multi-view applications.",
      deliverables: [
        "Reusable component libraries & hooks",
        "Interactive state-driven dashboards",
        "Next.js App Router pages & routing",
      ],
      projectProof: "Vijaya Mainframe ERP/CRM, Skillify, EV SmartNav",
      technologies: ["React 18", "React 19", "Next.js 15", "Vite"],
    },
    {
      number: "03",
      id: "responsive",
      title: "Responsive Web Design",
      description:
        "Crafting fluid, mobile-first layouts with Tailwind CSS that adapt cleanly across phones, tablets, and wide desktop screens.",
      deliverables: [
        "Mobile-first grid & flex systems",
        "Cross-browser layout consistency",
        "Reduced-motion accessible interactions",
      ],
      projectProof: "CivicFix, EV SmartNav, Skillify",
      technologies: ["Tailwind CSS", "CSS3", "Framer Motion"],
    },
    {
      number: "04",
      id: "api",
      title: "API Integration & Full-Stack Projects",
      description:
        "Connecting React frontends with Node.js, Express.js, and PostgreSQL/MongoDB backends using Axios, REST APIs, and AI services.",
      deliverables: [
        "Axios & REST API client integration",
        "MERN & PostgreSQL CRUD workflows",
        "Google Gemini AI chatbot & workflow integration",
      ],
      projectProof: "CivicFix, Skillify, Vijaya Mainframe Chatbot",
      technologies: ["Node.js", "Express.js", "Axios", "PostgreSQL", "MongoDB"],
    },
  ],

  stackLayers: [
    {
      layer: "Languages",
      index: "01",
      variant: "dark",
      explanation: "Core programming languages for web engineering, scripting, and CS fundamentals.",
      usedIn: "All projects, DSA problem solving & coding competitions",
      technologies: ["JavaScript", "TypeScript", "Python", "C", "C++"],
      details: [
        { name: "JavaScript", context: "ES6+, async/await, DOM & browser APIs" },
        { name: "TypeScript", context: "Type-safe React & full-stack interfaces" },
        { name: "Python", context: "Data workflows, scripting & AI logic" },
        { name: "C & C++", context: "Data structures, algorithms & CS fundamentals" },
      ],
    },
    {
      layer: "Interface",
      index: "02",
      variant: "ivory",
      explanation: "Component frameworks and styling systems for responsive user interfaces.",
      usedIn: "CivicFix, Skillify, EV SmartNav & Vijaya Mainframe ERP/CRM",
      technologies: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
      details: [
        { name: "React.js", context: "Reusable components, hooks & dashboard UIs" },
        { name: "Next.js", context: "App Router, SSR/static rendering & routing" },
        { name: "Tailwind CSS", context: "Responsive utility styling & design systems" },
        { name: "HTML5 & CSS3", context: "Semantic structure, layout & transitions" },
      ],
    },
    {
      layer: "API",
      index: "03",
      variant: "dark",
      explanation: "Backend runtimes, RESTful routing, HTTP clients, and AI model integration.",
      usedIn: "CivicFix Express API, Skillify Gemini AI & Enterprise Chatbot",
      technologies: ["Node.js", "Express.js", "Axios", "REST APIs", "Gemini AI"],
      details: [
        { name: "Node.js", context: "Server runtime & backend application logic" },
        { name: "Express.js", context: "RESTful endpoints, middleware & routing" },
        { name: "REST APIs & Axios", context: "Client-server data fetching & error handling" },
        { name: "Google Gemini AI", context: "Natural-language chatbot & career workflows" },
      ],
    },
    {
      layer: "Data",
      index: "04",
      variant: "ivory",
      explanation: "Relational and NoSQL databases for structured application state.",
      usedIn: "CivicFix (PostgreSQL/Supabase), EV SmartNav & Skillify (Prisma)",
      technologies: ["PostgreSQL", "MongoDB", "SQL", "Supabase", "Prisma ORM"],
      details: [
        { name: "PostgreSQL", context: "Relational tables, queries & platform workflows" },
        { name: "MongoDB", context: "Document schemas & MERN CRUD operations" },
        { name: "SQL", context: "Schema structuring & relational querying" },
      ],
    },
    {
      layer: "Tools & Deployment",
      index: "05",
      variant: "dark",
      explanation: "Build tooling, version control, and cloud deployment workflows.",
      usedIn: "Skillify (Vercel), CivicFix (GitHub) & Vijaya Mainframe (Vite)",
      technologies: ["Git", "GitHub", "Vite", "Vercel"],
      details: [
        { name: "Git & GitHub", context: "Version control, branching & repositories" },
        { name: "Vite", context: "Fast frontend bundling & local dev server" },
      ],
    },
  ],

  projects: [
    {
      id: "civic-fix",
      index: "01",
      title: "CivicFix",
      subtitle: "Civic Infrastructure & Complaint Management Platform",
      category: "Full-Stack Web Application",
      overview:
        "A smart civic complaint and workforce management platform empowering citizens to report infrastructure issues with GPS geo-tagging and photo evidence.",
      problemStatement:
        "Local civic issues such as potholes, garbage accumulation, water leakages, and faulty streetlights often lack structured tracking, location precision, and clear resolution accountability.",
      keyFeatures: [
        "Citizen issue reporting with GPS geo-tagging and photo evidence uploads",
        "Interactive map views powered by Leaflet Maps for issue localization",
        "Field staff dispatch workflows and status updates from report to resolution",
        "Administrative dashboard for ticket triage and civic analytics",
      ],
      technologies: [
        "React 18",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Supabase",
        "Leaflet Maps",
        "Tailwind CSS",
      ],
      contribution:
        "Built the responsive React 18 & TypeScript frontend interfaces, integrated Leaflet map workflows and photo upload forms, and connected the UI with Express and PostgreSQL/Supabase APIs.",
      image: "/images/civicfix-featured.png",
      githubUrl: "https://github.com/atulbisen6201-byte/Civic-fix",
    },
    {
      id: "ev-smartnav",
      index: "02",
      title: "EV SmartNav",
      subtitle: "AI-Based EV Navigation & Charging Discovery",
      category: "Frontend & Data Workflows",
      overview:
        "An electric vehicle navigation and charging-station discovery platform designed to help EV drivers plan routes and locate compatible charging infrastructure.",
      problemStatement:
        "EV drivers face range anxiety and fragmented charging-station information when planning longer trips across unfamiliar routes.",
      keyFeatures: [
        "EV route planning interface tailored around charging stops",
        "Charging-station discovery and availability views",
        "Responsive navigation and EV telemetry dashboard UI",
        "Structured PostgreSQL data workflows supporting platform queries",
      ],
      technologies: [
        "React.js",
        "PostgreSQL",
        "Tailwind CSS",
        "REST APIs",
        "AI",
      ],
      contribution:
        "Worked on EV route planning and charging-station discovery features, designed responsive navigation and dashboard interfaces in React, and used PostgreSQL to support platform data workflows.",
      image: "/images/ev-smartnav-featured.png",
    },
    {
      id: "skillify",
      index: "03",
      title: "Skillify",
      subtitle: "AI-Powered Career & Learning Platform",
      category: "Next.js & Gemini AI",
      overview:
        "A career development and learning platform powered by Next.js 15 and Google Gemini AI, featuring an ATS resume builder, multilingual advisory chatbot, and 3D VR Career Rooms.",
      problemStatement:
        "Students and early-career developers struggle to get structured, actionable feedback on resume readiness, skill gaps, and tailored learning roadmaps.",
      keyFeatures: [
        "Personalized career pathway recommendations via Google Gemini AI",
        "Interactive ATS resume builder and real-time optimization feedback",
        "Multilingual advisory chatbot supporting 8+ languages",
        "Interactive 3D VR Career Rooms built with Three.js",
      ],
      technologies: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Google Gemini AI",
        "PostgreSQL",
        "Prisma ORM",
        "Three.js",
        "Tailwind CSS",
      ],
      contribution:
        "Architected the Next.js & TypeScript frontend, built the interactive ATS resume builder and multilingual Gemini AI chat interface, and integrated Prisma ORM with PostgreSQL.",
      image: "/images/skillify-featured.png",
      liveUrl: "https://skillify-pied-ten.vercel.app",
      githubUrl: "https://github.com/atulbisen6201-byte/SKILLIFY",
    },
  ],

  timeline: [
    {
      index: "01",
      timeline: "6 Months",
      title: "MERN Stack Developer — Vijaya Mainframe Technologies",
      subtitle: "Enterprise ERP / CRM Frontend & API Integration",
      description:
        "Contributed to enterprise ERP and CRM platforms for HR, inventory, accounting, and project workflows.",
      bullets: [
        "Built responsive React 18 interfaces and reusable dashboard components.",
        "Used Vite, Tailwind CSS, and Axios for REST API integration.",
        "Contributed to a Google Gemini-powered chatbot for natural-language assistance.",
      ],
      tag: "Experience",
    },
    {
      index: "02",
      timeline: "2024 – Present",
      title: "B.Tech in CSE (Data Science)",
      subtitle: "Oriental Institute of Science & Technology (OIST), Bhopal",
      description:
        "Pursuing undergraduate engineering in Computer Science & Data Science. Current academic standing: 7.89 CGPA.",
      tag: "Education",
    },
    {
      index: "03",
      timeline: "Team & Solo Builds",
      title: "Full-Stack Project Contributions",
      subtitle: "CivicFix · EV SmartNav · Skillify",
      description:
        "Designed and implemented frontend architectures, interactive maps, ATS resume tools, and PostgreSQL/Express integrations across three verified platforms.",
      tag: "Projects",
    },
    {
      index: "04",
      timeline: "2024",
      title: "Higher Secondary (Class XII)",
      subtitle: "Modern Higher Secondary School, Seoni, Madhya Pradesh",
      description:
        "Completed Higher Secondary education with 70.1% before starting B.Tech at OIST Bhopal.",
      tag: "Education",
    },
  ],

  achievements: [
    {
      number: "01",
      title: "College-Level Coding Competition",
      category: "1st Place Winner",
      issuer: "OIST Bhopal",
      description:
        "Won first place in a college-level coding competition for algorithmic problem-solving and development skills.",
    },
    {
      number: "02",
      title: "Specialized Technical Workshops",
      category: "Bootcamp & Training",
      issuer: "Verified Participation",
      description:
        "Completed intensive workshops on Data Structures & Algorithms (DSA), Generative AI, Agentic AI, and Developer Bootcamp.",
    },
    {
      number: "03",
      title: "Technical Webinars & Web Standards",
      category: "Continuous Learning",
      issuer: "Verified Participation",
      description:
        "Attended technical webinars focused on modern web engineering paradigms and emerging AI tooling.",
    },
  ],
};
