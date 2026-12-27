import {
  siReact,
  siJavascript,
  siTypescript,
  siPython,
  siHtml5,
  siCss,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siGithub,
  siDocker,
  siGooglegemini,
  siTensorflow,
  siNextdotjs,
  siTailwindcss,
  siRedux,
  siCplusplus,
  siGooglecolab,
  siScratch,
  siNotebooklm,
  siLangchain,
} from 'simple-icons';
import {
  Bot,
  Building2,
  Database,
  Eye,
  MessageSquare,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';

const BRAND_MAP = {
  react: { icon: siReact, color: '#61DAFB' },
  javascript: { icon: siJavascript, color: '#F7DF1E' },
  typescript: { icon: siTypescript, color: '#3178C6' },
  python: { icon: siPython, color: '#3B82F6' },
  html5: { icon: siHtml5, color: '#E34F26' },
  css3: { icon: siCss, color: '#A78BFA' },
  nodejs: { icon: siNodedotjs, color: '#68B955' },
  express: { icon: siExpress, color: '#F1F5F9' },
  mongodb: { icon: siMongodb, color: '#47A248' },
  mysql: { icon: siMysql, color: '#38BDF8' },
  github: { icon: siGithub, color: '#F1F5F9' },
  docker: { icon: siDocker, color: '#38BDF8' },
  tensorflow: { icon: siTensorflow, color: '#FF6F00' },
  nextjs: { icon: siNextdotjs, color: '#F1F5F9' },
  tailwind: { icon: siTailwindcss, color: '#22D3EE' },
  redux: { icon: siRedux, color: '#A78BFA' },
  cplusplus: { icon: siCplusplus, color: '#60A5FA' },
  colab: { icon: siGooglecolab, color: '#F9AB00' },
  scratch: { icon: siScratch, color: '#A78BFA' },
  notebooklm: { icon: siNotebooklm, color: '#F1F5F9' },
  langchain: { icon: siLangchain, color: '#7FC8FF' },
  gemini: { icon: siGooglegemini, color: '#8B5CF6' },
};

const LUCIDE_FALLBACK = {
  'rest-apis': Workflow,
  sql: Database,
  genai: Sparkles,
  ml: Bot,
  cv: Eye,
  prompting: Terminal,
  agents: Bot,
  chatgpt: MessageSquare,
  erp: Building2,
};

export function TechBrandIcon({ brandKey, className = 'w-6 h-6' }) {
  if (brandKey === 'google-ai-studio') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="googleAiStudioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="48%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <path d={siGooglegemini.path} fill="url(#googleAiStudioGrad)" />
      </svg>
    );
  }

  if (brandKey === 'openai') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <g transform="translate(12 12)" stroke="#F1F5F9" strokeWidth="1.55" strokeLinejoin="round">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect
              key={deg}
              x="-2.2"
              y="-8.8"
              width="6.4"
              height="9.2"
              rx="3.2"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      </svg>
    );
  }

  if (brandKey === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          d="M17.5 2.5 9.2 10.1 4.4 6.5 2.5 7.8v8.4l1.9 1.3 4.8-3.6 8.3 7.6 4-1.9V4.4l-4-1.9Z"
          fill="#007ACC"
        />
        <path d="M17.5 2.5v19l4-1.9V4.4l-4-1.9Z" fill="#38BDF8" />
        <path d="M4.4 6.5 2.5 7.8v8.4l1.9 1.3 4.8-3.6-4.8-7.4Z" fill="#0284C7" opacity="0.85" />
      </svg>
    );
  }

  if (brandKey === 'canva') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10.5" fill="url(#canvaGrad)" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="12"
          fill="#FFFFFF"
        >
          C
        </text>
      </svg>
    );
  }

  const brand = BRAND_MAP[brandKey];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill={brand.color} aria-hidden="true">
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const FallbackIcon = LUCIDE_FALLBACK[brandKey] || Sparkles;
  return <FallbackIcon className={className} aria-hidden="true" />;
}
