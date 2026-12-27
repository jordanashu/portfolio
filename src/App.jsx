import { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { MotionConfig, frame, cancelFrame } from 'motion/react';
import { NeuralBackground } from './components/NeuralBackground';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIAssistantRive } from './components/AIAssistantRive';
import FireworkCursor from './components/FireworkCursor';
import { ScrollProgress } from './components/ui/scroll-progress';
import { useReducedMotion } from './hooks/useMediaQuery';

const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'skills',
  'certifications',
  'contact',
];

function PortfolioShell() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Drive Lenis inside Motion's unified animation frame loop
  useEffect(() => {
    if (prefersReduced) return;

    function update(data) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [prefersReduced]);

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const content = (
    <div className="relative min-h-screen bg-[#080B14] text-slate-100 overflow-x-clip">
      {/* Subtle Futuristic Neural Background */}
      <NeuralBackground />

      {/* Brief Opening Reveal */}
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {/* Desktop-Only GPGPU Firework Particle Cursor */}
      <FireworkCursor
        label={false}
        color="#22D3EE"
        colors={['#3B82F6', '#8B5CF6', '#22D3EE']}
        density={45}
        size={1.2}
        lifetime={2}
        bloomStrength={45}
      />

      {/* Scroll Progress Hairline & Back-to-Top Ring */}
      <ScrollProgress />

      {/* Sticky Glass Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content */}
      <main className="relative z-10 w-full">
        <Hero ready={!isLoading} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {/* Interactive Gaze-Tracking AI Companion (Rive-ready adapter + graceful built-in character) */}
      <div className="fixed bottom-5 left-5 z-40 hidden md:block">
        <AIAssistantRive activeSection={activeSection} />
      </div>
    </div>
  );

  if (prefersReduced) {
    return content;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: true }}
    >
      {content}
    </ReactLenis>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}
