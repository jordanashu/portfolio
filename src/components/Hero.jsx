import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createScope, createTimeline, animate, stagger } from 'animejs';
import { useLenis } from 'lenis/react';
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';
import { LazyImage } from './LazyImage';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { MagneticButton } from './ui/magnetic-button';
import { Badge } from './ui/badge';

const HeroScene = lazy(() => import('./HeroScene'));

const FLOATING_BADGES = [
  { label: 'AI & GenAI', icon: Sparkles, pos: 'top-6 left-2 sm:left-4', color: 'text-cyan-300 border-cyan-400/30' },
  { label: 'Python', icon: Terminal, pos: 'top-16 right-0 sm:right-2', color: 'text-blue-300 border-blue-400/30' },
  { label: 'React', icon: Code2, pos: 'bottom-28 -left-1 sm:left-0', color: 'text-cyan-200 border-cyan-400/25' },
  { label: 'ML / Agents', icon: Bot, pos: 'bottom-14 right-2 sm:right-4', color: 'text-violet-300 border-violet-400/30' },
  { label: 'Full Stack', icon: Cpu, pos: 'top-1/2 -left-2 hidden sm:flex', color: 'text-blue-200 border-blue-400/25' },
];

export function Hero({ ready = true }) {
  const heroRootRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();

  // Cycle rotating roles smoothly (owned by Motion AnimatePresence)
  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  // Anime.js v5 owns the hero typographic entrance timeline & floating orbital chips
  useEffect(() => {
    if (!ready || prefersReduced || !heroRootRef.current) return;

    const scope = createScope({ root: heroRootRef.current }).add(() => {
      createTimeline()
        .add('.anime-hero-line', {
          y: [36, 0],
          opacity: [0, 1],
          duration: 720,
          delay: stagger(95),
          ease: 'outExpo',
        })
        .add(
          '.anime-hero-fade',
          {
            y: [18, 0],
            opacity: [0, 1],
            duration: 580,
            delay: stagger(70),
            ease: 'outCubic',
          },
          '-=420'
        );

      animate('.anime-float-chip', {
        y: [-6, 6],
        duration: 2800,
        delay: stagger(320),
        alternate: true,
        loop: true,
        ease: 'inOutSine',
      });
    });

    return () => scope.revert();
  }, [ready, prefersReduced]);

  // Lightweight GPU tilt on portrait container (desktop only)
  const handleStageMove = (e) => {
    if (isMobile || prefersReduced || e.pointerType === 'touch' || !portraitWrapRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    portraitWrapRef.current.style.transform = `perspective(900px) translate3d(${nx * 14}px, ${ny * 10}px, 0) rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg)`;
  };

  const handleStageLeave = () => {
    if (!portraitWrapRef.current) return;
    portraitWrapRef.current.style.transform = 'perspective(900px) translate3d(0,0,0) rotateY(0deg) rotateX(0deg)';
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRootRef}
      className="relative min-h-screen w-full flex items-center pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Identity, Headline, Rotating Roles, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status Badges */}
            <div className="anime-hero-fade flex flex-wrap items-center gap-2 mb-5">
              <Badge variant="cyan">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                </span>
                <span>{personalData.status}</span>
              </Badge>
              <Badge variant="violet">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-300" />
                <span>Google Certified Educator</span>
              </Badge>
            </div>

            {/* Name Eyebrow */}
            <div className="anime-hero-fade flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-gradient-to-r from-cyan-400 to-blue-500" />
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan-200 font-semibold">
                {personalData.name}
              </span>
            </div>

            {/* Main Editorial Headline (Anime.js animated) */}
            <h1 className="text-4xl sm:text-5xl xl:text-[4.25rem] font-bold tracking-tight text-white leading-[1.05] mb-5">
              <span className="block overflow-hidden">
                <span className="anime-hero-line inline-block">Building the Future</span>
              </span>
              <span className="block overflow-hidden">
                <span className="anime-hero-line inline-block">
                  with <span className="text-gradient-ai">AI &amp; Code.</span>
                </span>
              </span>
            </h1>

            {/* Dynamic Cycling Role Line (Motion AnimatePresence) */}
            <div className="anime-hero-fade flex flex-wrap items-center gap-2.5 mb-5 text-base sm:text-lg font-mono">
              <span className="text-slate-400">&gt;</span>
              <div className="relative h-8 min-w-[230px] sm:min-w-[290px] overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalData.rotatingRoles[roleIndex]}
                    initial={prefersReduced ? { opacity: 1 } : { y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: -20, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-gradient-violet font-semibold tracking-tight whitespace-nowrap"
                  >
                    {personalData.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Verified Subheadline */}
            <p className="anime-hero-fade text-sm sm:text-base lg:text-lg text-slate-300/90 leading-relaxed max-w-2xl mb-8">
              {personalData.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="anime-hero-fade flex flex-wrap items-center gap-3.5 mb-8">
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="btn-sheen inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_34px_-10px_rgba(34,211,238,0.55)] hover:shadow-[0_16px_42px_-8px_rgba(139,92,246,0.55)] transition-shadow"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-[#101625]/85 hover:border-cyan-400/45 hover:bg-[#151e34] px-6 py-3.5 text-sm font-medium text-slate-100 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticButton>
            </div>

            {/* Social Row & Quick Context */}
            <div className="anime-hero-fade flex flex-wrap items-center gap-4 pt-6 border-t border-white/10 w-full max-w-xl">
              <div className="flex items-center gap-2.5">
                <a
                  href={personalData.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalData.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-violet-300 hover:border-violet-400/40 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalData.links.email}
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-blue-300 hover:border-blue-400/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <span className="h-5 w-[1px] bg-white/10 hidden sm:inline-block" />

              <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <span className="text-cyan-300 font-semibold">3+ yrs</span>
                <span>•</span>
                <span>{personalData.currentOrg}</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Portrait + Lazy Three.js AI Core + Floating Tech Chips */}
          <div
            className="lg:col-span-5 relative h-[420px] sm:h-[500px] lg:h-[560px] w-full flex items-center justify-center"
            onPointerMove={handleStageMove}
            onPointerLeave={handleStageLeave}
          >
            {/* Ambient radial spotlight behind portrait */}
            <div
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-600/18 to-cyan-400/18 blur-[72px] pointer-events-none"
              aria-hidden="true"
            />

            {/* Lazy-loaded Three.js 3D AI Core */}
            {!prefersReduced && (
              <div className="absolute inset-0 z-10 pointer-events-auto opacity-90" aria-hidden="true">
                <Suspense fallback={null}>
                  <HeroScene isMobile={isMobile} />
                </Suspense>
              </div>
            )}

            {/* Real Portrait Cutout (optimized, transparent RGBA with seamless bottom alpha mask) */}
            <div
              ref={portraitWrapRef}
              style={{
                maskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 78%, transparent 100%)',
              }}
              className="relative z-20 w-[290px] sm:w-[350px] lg:w-[400px] max-w-full h-[92%] flex items-end justify-center pointer-events-none transition-transform duration-300 ease-out will-change-transform"
            >
              <LazyImage
                src="/profile.png"
                alt="Ashutosh Kumar Singh — AI Educator and Full Stack Developer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
              />
            </div>

            {/* Floating Technology Chips (Anime.js vertical float loop) */}
            {FLOATING_BADGES.map((chip) => {
              const Icon = chip.icon;
              return (
                <div
                  key={chip.label}
                  className={`anime-float-chip absolute z-30 ${chip.pos} inline-flex items-center gap-1.5 rounded-full border bg-[#0b1120]/85 backdrop-blur-md px-3 py-1.5 text-[11px] font-mono shadow-[0_8px_28px_rgba(0,0,0,0.55)] pointer-events-none ${chip.color}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{chip.label}</span>
                </div>
              );
            })}

            {/* Minimal Bottom Terminal Tag */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0b1120]/90 backdrop-blur-md px-3.5 py-1 text-[10px] font-mono tracking-widest uppercase text-slate-300 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>ASHU.DEV :: AI_EDUCATOR</span>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-8 lg:mt-6 flex justify-center">
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 hover:text-cyan-300 transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
