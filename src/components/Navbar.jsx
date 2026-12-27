import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLenis } from 'lenis/react';
import { Menu, X, Sparkles, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './ui/magnetic-button';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (id === 'hero') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.05 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, { offset: -76, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'py-2.5' : 'py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            'flex items-center justify-between gap-3 rounded-2xl transition-all duration-300 px-3 sm:px-4',
            isScrolled
              ? 'glass-nav py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'py-1 border border-transparent'
          )}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavigate(e, 'hero')}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full rounded-[10px] bg-[#080B14] flex items-center justify-center font-mono font-bold text-xs tracking-tighter">
                <span className="text-cyan-400">A</span>
                <span className="text-violet-400">K</span>
              </div>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-sm font-bold tracking-wider text-white">
                ASHU<span className="text-cyan-400">.DEV</span>
              </span>
              <span className="mt-0.5 text-[10px] font-mono tracking-widest uppercase text-slate-400 hidden sm:inline">
                AI Educator &amp; Dev
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-white/10 bg-[#0d1323]/75 backdrop-blur-md p-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavigate(e, link.id)}
                  className={cn(
                    'relative px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-mono tracking-wide whitespace-nowrap transition-colors',
                    isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-100'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/25 via-cyan-400/20 to-violet-500/25 border border-cyan-400/35"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <MagneticButton strength={0.18}>
              <a
                href="#contact"
                onClick={(e) => handleNavigate(e, 'contact')}
                className="btn-sheen inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-cyan-400/40 bg-gradient-to-r from-blue-500/20 via-cyan-400/15 to-violet-500/20 px-3.5 xl:px-4 py-2 text-xs font-mono font-medium text-cyan-200 hover:text-white hover:border-cyan-300/70 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>Let&apos;s Connect</span>
              </a>
            </MagneticButton>
          </div>

          {/* Mobile/Tablet Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile/Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden mx-4 mt-2 rounded-2xl glass-drawer p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavigate(e, link.id)}
                    className={cn(
                      'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-mono transition-colors',
                      isActive
                        ? 'bg-cyan-400/12 text-cyan-200 border border-cyan-400/25'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    )}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </a>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-white/10">
              <a
                href="#contact"
                onClick={(e) => handleNavigate(e, 'contact')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-slate-950 font-semibold text-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
