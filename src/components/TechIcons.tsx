import React from "react";

export function GithubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function TwitterIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ReactIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function NextjsIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none">
      <mask height="180" id="mask-next" maskUnits="userSpaceOnUse" width="180" x="0" y="0">
        <circle cx="90" cy="90" fill="white" r="90" />
      </mask>
      <g mask="url(#mask-next)">
        <circle cx="90" cy="90" fill="#000" r="90" />
        <path
          d="M149.508 157.538L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.176 149.508 157.538Z"
          fill="url(#paint0_linear_next)"
        />
        <rect fill="url(#paint1_linear_next)" height="72" width="12" x="115" y="54" />
      </g>
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paint0_linear_next"
          x1="109"
          x2="144.5"
          y1="116.5"
          y2="160.5"
        >
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id="paint1_linear_next"
          x1="121"
          x2="120.799"
          y1="54"
          y2="106.875"
        >
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TypeScriptIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="20" fill="#3178C6" />
      <path
        d="M68.5 73.5C68.5 73.5 74.5 70.5 79.5 70.5C84.5 70.5 86.5 72.5 86.5 75.5C86.5 78.5 84.5 80.5 79.5 82.5C72.5 85.5 68.5 89.5 68.5 97.5C68.5 106.5 75.5 110.5 84.5 110.5C90.5 110.5 96.5 108.5 99.5 106.5L96.5 95.5C96.5 95.5 91.5 98.5 85.5 98.5C80.5 98.5 78.5 96.5 78.5 93.5C78.5 90.5 81.5 88.5 87.5 85.5C94.5 82.5 98.5 78.5 98.5 71.5C98.5 63.5 91.5 59.5 82.5 59.5C76.5 59.5 69.5 61.5 65.5 64.5L68.5 73.5ZM26.5 71.5H41.5V110.5H53.5V71.5H68.5V60.5H26.5V71.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <rect width="128" height="128" rx="20" fill="#F7DF1E" />
      <path
        d="M40.5 106.5C45.5 106.5 49.5 104.5 52.5 100.5L52.5 61.5H41.5V93.5C39.5 94.5 37.5 95.5 34.5 95.5C28.5 95.5 26.5 92.5 26.5 85.5V81.5H15.5V86.5C15.5 99.5 22.5 106.5 40.5 106.5ZM72.5 99.5C76.5 101.5 81.5 103.5 88.5 103.5C95.5 103.5 99.5 100.5 99.5 95.5C99.5 90.5 96.5 87.5 88.5 84.5C78.5 80.5 73.5 75.5 73.5 67.5C73.5 58.5 81.5 52.5 93.5 52.5C99.5 52.5 105.5 54.5 109.5 56.5L105.5 67.5C102.5 65.5 98.5 63.5 93.5 63.5C87.5 63.5 84.5 66.5 84.5 69.5C84.5 73.5 87.5 75.5 94.5 78.5C104.5 82.5 110.5 87.5 110.5 95.5C110.5 105.5 102.5 113.5 87.5 113.5C80.5 113.5 73.5 111.5 67.5 108.5L72.5 99.5Z"
        fill="#000000"
      />
    </svg>
  );
}

export function NodejsIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} fill="none">
      <path
        d="M64 8L16 36V92L64 120L112 92V36L64 8Z"
        fill="#339933"
      />
      <path
        d="M64 22L28 43V85L64 106L100 85V43L64 22Z"
        fill="#215732"
      />
      <path
        d="M64 35L40 49V79L64 93L88 79V49L64 35Z"
        fill="#339933"
      />
    </svg>
  );
}

export function TailwindIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function PythonIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <path
        d="M63.5 10C42.2 10 43.5 19.3 43.5 19.3L43.6 29H64v3H30.4S17 30.5 17 51.8c0 21.4 11.7 20.6 11.7 20.6H39v-14s-.7-16.7 16.4-16.7h28.1s15.9.3 15.9-15.6C89.4 10.4 75 10 63.5 10zM53.7 20.1c2.4 0 4.4 2 4.4 4.4s-2 4.4-4.4 4.4-4.4-2-4.4-4.4c0-2.5 2-4.4 4.4-4.4z"
        fill="#3776AB"
      />
      <path
        d="M64.5 118c21.3 0 20-9.3 20-9.3l-.1-9.7H64v-3h33.6s13.4 1.5 13.4-19.8c0-21.4-11.7-20.6-11.7-20.6H89v14s.7 16.7-16.4 16.7H44.5S28.6 86 28.6 102c0 15.7 14.4 16 25.9 16h10zm9.8-10.1c-2.4 0-4.4-2-4.4-4.4s2-4.4 4.4-4.4 4.4 2 4.4 4.4c0 2.5-2 4.4-4.4 4.4z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function PostgresIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} fill="none">
      <rect width="128" height="128" rx="20" fill="#336791" />
      <path
        d="M64 26C45 26 34 39 34 56C34 76 52 92 64 102C76 92 94 76 94 56C94 39 83 26 64 26ZM64 42C71 42 76 48 76 56C76 64 71 70 64 70C57 70 52 64 52 56C52 48 57 42 64 42Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function HuggingFaceIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <circle cx="64" cy="64" r="60" fill="#FFD21E" />
      <circle cx="45" cy="55" r="8" fill="#111" />
      <circle cx="83" cy="55" r="8" fill="#111" />
      <path
        d="M45 78 C 55 95, 73 95, 83 78"
        stroke="#111"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="36" cy="68" r="6" fill="#FFA500" opacity="0.6" />
      <circle cx="92" cy="68" r="6" fill="#FFA500" opacity="0.6" />
    </svg>
  );
}

export function Html5Icon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <path d="M19 116L9 4h110l-10 112-45 12z" fill="#E44D26" />
      <path d="M64 117l36-10 8-94H64z" fill="#F16529" />
      <path d="M64 53H46l-2-20h40l2-20H30l5 56h29zm0 46l-.3.1-20-5-1.3-15H31l2 27 31 9z" fill="#EBEBEB" />
      <path d="M64 53h18l-2 20-16 4.3v13.5l23-6.2 3-31.6H64zm0-40v20h34l2-20z" fill="#FFFFFF" />
    </svg>
  );
}

export function Css3Icon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className}>
      <path d="M19 116L9 4h110l-10 112-45 12z" fill="#1572B6" />
      <path d="M64 117l36-10 8-94H64z" fill="#33A9DC" />
      <path d="M64 53H46l-2-20h40l2-20H30l5 56h29zm0 46l-.3.1-20-5-1.3-15H31l2 27 31 9z" fill="#EBEBEB" />
      <path d="M64 53h18l-2 20-16 4.3v13.5l23-6.2 3-31.6H64zm0-40v20h34l2-20z" fill="#FFFFFF" />
    </svg>
  );
}

export function ExpressIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center font-bold text-sm tracking-wider text-white ${className}`}>
      EX
    </div>
  );
}

export function MongodbIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 2C11.5 2 11 3.5 10.5 5.5C9.5 9.5 7 13 7 16.5C7 19.5 9 22 12 22C15 22 17 19.5 17 16.5C17 13 14.5 9.5 13.5 5.5C13 3.5 12.5 2 12 2Z"
        fill="#47A248"
      />
      <path
        d="M12 2V22C15 22 17 19.5 17 16.5C17 13 14.5 9.5 13.5 5.5C13 3.5 12.5 2 12 2Z"
        fill="#499D4A"
      />
      <path
        d="M12 21.5C11.8 21.5 11.5 20.5 11.5 19C11.5 17.5 11.8 16 12 16C12.2 16 12.5 17.5 12.5 19C12.5 20.5 12.2 21.5 12 21.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GeminiIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" />
      <path d="M19 16L19.9 19.1L23 20L19.9 20.9L19 24L18.1 20.9L15 20L18.1 19.1L19 16Z" opacity="0.7" />
    </svg>
  );
}

export function GitIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M2.6 10.6L10.6 2.6C11.4 1.8 12.6 1.8 13.4 2.6L15.9 5.1L13.6 7.4C13 7.2 12.3 7.4 11.8 7.9C11.2 8.5 11.1 9.4 11.4 10.1L9.2 12.3C8.5 12 7.6 12.1 7 12.7C6.2 13.5 6.2 14.8 7 15.6C7.8 16.4 9.1 16.4 9.9 15.6C10.5 15 10.6 14.1 10.3 13.4L12.4 11.3C13.1 11.6 14 11.5 14.6 10.9C15.2 10.3 15.4 9.4 15.1 8.7L17.4 6.4L21.4 10.4C22.2 11.2 22.2 12.4 21.4 13.2L13.4 21.2C12.6 22 11.4 22 10.6 21.2L2.6 13.2C1.8 12.5 1.8 11.3 2.6 10.6Z" />
    </svg>
  );
}

interface TechIconLookupProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-5 h-5" }: TechIconLookupProps) {
  const normalized = name.toLowerCase().replace(/[\s.-]/g, "");

  switch (normalized) {
    case "react":
    case "reactjs":
      return <ReactIcon className={className} />;
    case "next":
    case "nextjs":
      return <NextjsIcon className={className} />;
    case "typescript":
    case "ts":
      return <TypeScriptIcon className={className} />;
    case "javascript":
    case "js":
      return <JavaScriptIcon className={className} />;
    case "node":
    case "nodejs":
      return <NodejsIcon className={className} />;
    case "express":
    case "expressjs":
      return <ExpressIcon className={className} />;
    case "tailwind":
    case "tailwindcss":
      return <TailwindIcon className={className} />;
    case "python":
      return <PythonIcon className={className} />;
    case "sql":
    case "postgres":
    case "postgresql":
      return <PostgresIcon className={className} />;
    case "mongodb":
    case "mongo":
      return <MongodbIcon className={className} />;
    case "googlegeminiai":
    case "geminiai":
    case "gemini":
      return <GeminiIcon className={className} />;
    case "git":
    case "github":
      return <GitIcon className={className} />;
    case "huggingface":
    case "transformers":
      return <HuggingFaceIcon className={className} />;
    case "html":
    case "html5":
      return <Html5Icon className={className} />;
    case "css":
    case "css3":
      return <Css3Icon className={className} />;
    default:
      return (
        <span className="inline-flex items-center justify-center font-bold text-xs text-indigo-400 bg-indigo-950/80 rounded px-1.5 py-0.5">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
