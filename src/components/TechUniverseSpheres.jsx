import { Component, Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Moon, Sparkles, Sun, MousePointer2 } from 'lucide-react';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';

const RubberSpheres = lazy(() => import('./RubberSpheres'));

const SPHERE_TECH_LOGOS = [
  { name: 'React', src: '/tech-logos/react.svg' },
  { name: 'JavaScript', src: '/tech-logos/javascript.svg' },
  { name: 'TypeScript', src: '/tech-logos/typescript.svg' },
  { name: 'Python', src: '/tech-logos/python.svg' },
  { name: 'HTML5', src: '/tech-logos/html5.svg' },
  { name: 'CSS3', src: '/tech-logos/css3.svg' },
  { name: 'Node.js', src: '/tech-logos/nodejs.svg' },
  { name: 'Express.js', src: '/tech-logos/express.svg' },
  { name: 'MongoDB', src: '/tech-logos/mongodb.svg' },
  { name: 'MySQL', src: '/tech-logos/mysql.svg' },
  { name: 'GitHub', src: '/tech-logos/github.svg' },
  { name: 'Docker', src: '/tech-logos/docker.svg' },
  { name: 'Google AI Studio', src: '/tech-logos/google-ai-studio.svg' },
  { name: 'TensorFlow', src: '/tech-logos/tensorflow.svg' },
  { name: 'OpenAI', src: '/tech-logos/openai.svg' },
];

const DARK_BALLOON_COLORS = [
  '#132247',
  '#1D4ED8',
  '#3B82F6',
  '#7C3AED',
  '#8B5CF6',
  '#0891B2',
  '#22D3EE',
];

const LIGHT_BALLOON_COLORS = [
  '#FFFFFF',
  '#EDE9FE',
  '#DDD6FE',
  '#C4B5FD',
  '#BFDBFE',
  '#BAE6FD',
  '#FBCFE8',
  '#FFD1DC',
];

const SPHERE_IMAGES = SPHERE_TECH_LOGOS.map((item) => ({
  image: item.src,
  fit: 'Contain',
  offsetX: 0,
  offsetY: 0,
}));

const SPHERE_MATERIAL = {
  roughness: 24,
  gloss: 100,
  transparency: 0,
};

const SPHERE_MOTION = {
  gravityAnchor: 'Center',
  bounciness: 92,
  mouseForce: 100,
  parallax: 90,
};

const REDUCED_MOTION = {
  gravityAnchor: 'Center',
  bounciness: 92,
  mouseForce: 0,
  parallax: 0,
};

function readDocumentTheme() {
  if (typeof window === 'undefined') return 'dark';
  const root = document.documentElement;
  const dataTheme = root.getAttribute('data-theme');
  if (dataTheme === 'light' || dataTheme === 'dark') return dataTheme;
  if (root.classList.contains('light')) return 'light';
  if (root.classList.contains('dark')) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function useDocumentTheme() {
  const [theme, setTheme] = useState(readDocumentTheme);

  useEffect(() => {
    const sync = () => setTheme(readDocumentTheme());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const media = window.matchMedia('(prefers-color-scheme: light)');
    media.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);

  return theme;
}

class SpheresErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function TechUniverseSpheres({ onSelectTechName }) {
  const documentTheme = useDocumentTheme();
  const [stageOverride, setStageOverride] = useState(null);
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const prefersReduced = useReducedMotion();

  const activeTheme =
    stageOverride && stageOverride.syncedWith === documentTheme
      ? stageOverride.value
      : documentTheme;
  const isDark = activeTheme === 'dark';

  const sceneConfig = useMemo(() => {
    if (isMobile) {
      return {
        density: 15,
        dotSize: 175,
        field: { spreadX: 90, spreadY: 112 },
        sphereSegments: 28,
        shadowMapSize: 512,
        maxDpr: 1.5,
      };
    }
    if (isTablet) {
      return {
        density: 24,
        dotSize: 190,
        field: { spreadX: 128, spreadY: 94 },
        sphereSegments: 36,
        shadowMapSize: 1024,
        maxDpr: 1.75,
      };
    }
    return {
      density: 30,
      dotSize: 215,
      field: { spreadX: 165, spreadY: 92 },
      sphereSegments: 48,
      shadowMapSize: 2048,
      maxDpr: 2,
    };
  }, [isMobile, isTablet]);

  const balloonColors = isDark ? DARK_BALLOON_COLORS : LIGHT_BALLOON_COLORS;
  const baseColor = isDark ? '#DBEAFE' : '#EDE9FE';
  const lighting = isDark ? 'Soft Studio' : 'Bright Professional';

  const staticFallback = (
    <div
      className={`w-full h-full flex flex-wrap items-center justify-center gap-3 p-6 sm:p-10 ${
        isDark ? 'text-slate-200' : 'text-slate-800'
      }`}
    >
      {SPHERE_TECH_LOGOS.map((tech) => (
        <div
          key={tech.name}
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono border ${
            isDark
              ? 'bg-slate-900/70 border-white/10'
              : 'bg-white/85 border-slate-300/60 shadow-sm'
          }`}
        >
          <img
            src={tech.src}
            alt={tech.name}
            width="24"
            height="24"
            className="w-6 h-6 object-contain"
          />
          <span>{tech.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`relative rounded-3xl overflow-hidden border transition-colors duration-500 mb-8 ${
        isDark
          ? 'border-cyan-400/20 bg-gradient-to-br from-[#070d1f] via-[#0d1634] to-[#110d2b] shadow-[0_24px_70px_-24px_rgba(34,211,238,0.28)]'
          : 'border-violet-200/90 bg-gradient-to-br from-[#eef2ff] via-[#f3e8ff] to-[#fce7f3] shadow-[0_24px_70px_-24px_rgba(139,92,246,0.24)]'
      }`}
    >
      {/* Subtle atmospheric glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {isDark ? (
          <>
            <div className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-blue-600/22 blur-[100px]" />
            <div className="absolute top-1/3 right-1/6 w-72 h-72 rounded-full bg-purple-600/22 blur-[105px]" />
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-cyan-500/18 blur-[100px]" />
          </>
        ) : (
          <>
            <div className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-sky-200/65 blur-[95px]" />
            <div className="absolute top-1/3 right-1/6 w-72 h-72 rounded-full bg-violet-200/60 blur-[100px]" />
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-pink-200/65 blur-[95px]" />
          </>
        )}
      </div>

      {/* Top Overlay Toolbar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 pt-4 pb-2">
        <div
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-mono backdrop-blur-md transition-colors ${
            isDark
              ? 'bg-slate-950/55 border-white/12 text-cyan-200'
              : 'bg-white/75 border-violet-200 text-slate-700 shadow-sm'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-cyan-400' : 'text-violet-500'}`} />
          <span></span>
          <span className={isDark ? 'text-slate-500' : 'text-slate-300'}>•</span>
          <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
            {SPHERE_TECH_LOGOS.length} 
          </span>
        </div>

        <div className="flex items-center gap-2">
        

          {/* Theme Palette Switch (syncs automatically with document theme switcher) */}
          <button
            type="button"
            onClick={() =>
              setStageOverride({
                value: isDark ? 'light' : 'dark',
                syncedWith: documentTheme,
              })
            }
            aria-label={isDark ? 'Switch spheres to light palette' : 'Switch spheres to dark palette'}
            title={isDark ? 'Preview light palette' : 'Preview dark palette'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono backdrop-blur-md transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-950/60 border-white/15 text-slate-200 hover:border-cyan-400/50 hover:text-white'
                : 'bg-white/85 border-violet-200 text-slate-700 hover:border-violet-400 hover:text-slate-900 shadow-sm'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-violet-600" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Rubber Spheres 3D Stage */}
      <div className="relative z-10 w-full h-[360px] sm:h-[430px] lg:h-[500px]">
        <SpheresErrorBoundary fallback={staticFallback}>
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <span
                  className={`text-xs font-mono ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Loading 3D technology spheres…
                </span>
              </div>
            }
          >
            <RubberSpheres
              sourceMode="Images"
              colorMode="Multi"
              background="transparent"
              baseColor={baseColor}
              balloonColors={balloonColors}
              lighting={lighting}
              density={sceneConfig.density}
              dotSize={sceneConfig.dotSize}
              field={sceneConfig.field}
              material={SPHERE_MATERIAL}
              motion={prefersReduced ? REDUCED_MOTION : SPHERE_MOTION}
              images={SPHERE_IMAGES}
              sphereSegments={sceneConfig.sphereSegments}
              shadowMapSize={sceneConfig.shadowMapSize}
              maxDpr={sceneConfig.maxDpr}
              reducedMotion={prefersReduced}
              ariaLabel="Interactive glossy 3D rubber spheres displaying 15 technologies: React, JavaScript, TypeScript, Python, HTML5, CSS3, Node.js, Express.js, MongoDB, MySQL, GitHub, Docker, Google AI Studio, TensorFlow, and OpenAI"
            />
          </Suspense>
        </SpheresErrorBoundary>
      </div>

      {/* Interactive Tech Chip Strip */}
      <div
        className={`relative z-20 px-4 sm:px-6 py-3.5 border-t backdrop-blur-md flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 transition-colors ${
          isDark
            ? 'bg-slate-950/45 border-white/10'
            : 'bg-white/65 border-violet-200/80'
        }`}
      >
        {SPHERE_TECH_LOGOS.map((tech) => (
          <button
            key={tech.name}
            type="button"
            onClick={() => onSelectTechName?.(tech.name)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.04] border-white/10 text-slate-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white'
                : 'bg-white/85 border-slate-200/90 text-slate-700 hover:border-violet-400 hover:bg-violet-50 hover:text-slate-900'
            }`}
          >
            <img
              src={tech.src}
              alt=""
              width="16"
              height="16"
              aria-hidden="true"
              className="w-4 h-4 object-contain shrink-0"
              loading="lazy"
            />
            <span>{tech.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
