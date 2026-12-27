import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../hooks/useMediaQuery';

const RiveRuntimeCanvas = lazy(() => import('./RiveRuntimeCanvas'));

const SECTION_TIPS = {
  hero: 'Hi! Move your cursor — I track you in real time.',
  about: 'MCA (CU) + BCA • 3+ years shaping AI education.',
  skills: 'Click any technology card to see classroom & project use.',
  projects: 'Check out Tanishkaips.com — live & +40% traffic growth!',
  experience: 'Teaching 100+ students & coordinating 500+ ERP records.',
  certifications: 'Google Gemini Certified Educator + CBSE & NPTEL credentials.',
  contact: 'Ready to collaborate on workshops or web builds?',
};

const QUICK_FACTS = [
  'Google Gemini Certified Educator',
  '100+ students mentored across grades 6–10',
  '30+ educators trained in GenAI workshops',
  'Built & scaled Tanishkaips.com (+40% traffic)',
  '500+ records coordinated in Edunext ERP',
];

class RiveErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Interactive gaze-tracking AI Companion ("NOVA").
 * Uses a built-in zero-latency SVG assistant by default and dynamically
 * lazy-loads `@rive-app/react-canvas` when a real `.riv` asset path is passed via `riveSrc`.
 */
export function AIAssistantRive({ activeSection = 'hero', riveSrc = null, className = '' }) {
  const prefersReduced = useReducedMotion();
  const widgetRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [tipIndex, setTipIndex] = useState(-1);
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    const handleMove = (e) => {
      if (e.pointerType === 'touch' || !widgetRef.current) return;
      const rect = widgetRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 280));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 280));
      pointerRef.current = { x: nx, y: ny };
      setGaze({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    let blinkTimeout;
    const scheduleBlink = () => {
      blinkTimeout = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 150);
      }, 3200 + Math.random() * 2600);
    };
    scheduleBlink();
    return () => clearTimeout(blinkTimeout);
  }, [prefersReduced]);

  const handleClick = () => {
    setTipIndex((prev) => (prev + 1) % QUICK_FACTS.length);
    setShowBubble(true);
  };

  const bubbleMessage =
    tipIndex >= 0
      ? QUICK_FACTS[tipIndex]
      : SECTION_TIPS[activeSection] || SECTION_TIPS.hero;

  const accentColor =
    activeSection === 'projects'
      ? '#38bdf8'
      : activeSection === 'skills'
      ? '#a78bfa'
      : activeSection === 'contact'
      ? '#34d399'
      : '#22d3ee';

  const eyeOffsetX = gaze.x * 5.2;
  const eyeOffsetY = gaze.y * 3.8;
  const headTilt = gaze.x * 6;

  const fallbackCharacter = (
    <motion.div
      animate={prefersReduced ? {} : { y: [0, -4, 0], rotate: headTilt * 0.45 }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              rotate: { type: 'spring', stiffness: 220, damping: 22 },
            }
      }
      className="relative w-full h-full flex items-center justify-center"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full drop-shadow-[0_10px_24px_rgba(34,211,238,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="novaBody" x1="18" y1="20" x2="102" y2="106" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#080b14" />
          </linearGradient>
          <linearGradient id="novaRim" x1="16" y1="18" x2="104" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <radialGradient id="novaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="60" cy="62" r="46" fill="url(#novaGlow)" />
        <ellipse
          cx="60"
          cy="64"
          rx="49"
          ry="16"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          transform="rotate(-14 60 64)"
        />
        <line x1="60" y1="26" x2="60" y2="14" stroke="url(#novaRim)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="60" cy="12" r={isHovered ? 5.2 : 4} fill={accentColor}>
          {!prefersReduced && (
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          )}
        </circle>
        <rect x="17" y="51" width="9" height="22" rx="4.5" fill="url(#novaBody)" stroke="url(#novaRim)" strokeWidth="1.5" />
        <rect x="94" y="51" width="9" height="22" rx="4.5" fill="url(#novaBody)" stroke="url(#novaRim)" strokeWidth="1.5" />
        <rect x="24" y="27" width="72" height="62" rx="26" fill="url(#novaBody)" stroke="url(#novaRim)" strokeWidth="2.2" />
        <rect x="33" y="39" width="54" height="33" rx="14" fill="#050811" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />

        <g transform={`translate(${eyeOffsetX}, ${eyeOffsetY})`}>
          {isBlinking ? (
            <>
              <line x1="42" y1="55" x2="53" y2="55" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
              <line x1="67" y1="55" x2="78" y2="55" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : isHovered ? (
            <>
              <path d="M 42 57 Q 47.5 49 53 57" fill="none" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 67 57 Q 72.5 49 78 57" fill="none" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect x="42" y="48" width="11" height="14" rx="5.5" fill={accentColor} />
              <circle cx="46" cy="52" r="2" fill="#ffffff" fillOpacity="0.9" />
              <rect x="67" y="48" width="11" height="14" rx="5.5" fill={accentColor} />
              <circle cx="71" cy="52" r="2" fill="#ffffff" fillOpacity="0.9" />
            </>
          )}
        </g>

        <g transform="translate(46, 78)">
          {[0, 1, 2, 3, 4].map((bar) => (
            <rect
              key={bar}
              x={bar * 6}
              y={bar === 2 ? 0 : 1.5}
              width="3"
              height={bar === 2 ? 6 : 3}
              rx="1.5"
              fill={accentColor}
              fillOpacity={isHovered ? 0.95 : 0.55}
            >
              {!prefersReduced && (
                <animate
                  attributeName="height"
                  values={isHovered ? '2;7;2' : '2;4.5;2'}
                  dur={`${0.85 + bar * 0.14}s`}
                  repeatCount="indefinite"
                />
              )}
            </rect>
          ))}
        </g>

        <ellipse cx="60" cy="99" rx="22" ry="5" fill="#0f172a" stroke="url(#novaRim)" strokeWidth="1.5" strokeOpacity="0.7" />
      </svg>
    </motion.div>
  );

  return (
    <div
      ref={widgetRef}
      className={`relative flex flex-col items-start ${className}`}
      onPointerEnter={() => {
        setIsHovered(true);
        setShowBubble(true);
      }}
      onPointerLeave={() => {
        setIsHovered(false);
        if (tipIndex < 0) setShowBubble(false);
      }}
    >
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="mb-2 max-w-[225px] rounded-2xl rounded-bl-sm border border-cyan-400/30 bg-[#0b1120]/95 backdrop-blur-md px-3.5 py-2.5 text-[11px] font-mono text-slate-200 leading-relaxed shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between gap-2 mb-0.5">
              <span className="text-[10px] uppercase tracking-wider text-cyan-300 font-semibold">
                NOVA // AI Guide
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBubble(false);
                  setTipIndex(-1);
                }}
                aria-label="Dismiss AI guide message"
                className="text-slate-500 hover:text-white text-[10px] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p>{bubbleMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Interact with NOVA AI assistant"
        data-cursor="interactive"
        className="relative w-20 h-20 rounded-2xl surface-card-glass border border-cyan-400/25 hover:border-cyan-400/60 p-1 shadow-[0_16px_40px_rgba(0,0,0,0.65)] transition-colors cursor-pointer"
      >
        {riveSrc ? (
          <RiveErrorBoundary fallback={fallbackCharacter}>
            <Suspense fallback={fallbackCharacter}>
              <RiveRuntimeCanvas
                src={riveSrc}
                pointerRef={pointerRef}
                isHovered={isHovered}
              />
            </Suspense>
          </RiveErrorBoundary>
        ) : (
          fallbackCharacter
        )}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#080B14] px-2 py-0.5 text-[9px] font-mono tracking-wider text-cyan-300 shadow">
          {riveSrc ? 'RIVE LIVE' : 'AI GUIDE'}
        </span>
      </button>
    </div>
  );
}
