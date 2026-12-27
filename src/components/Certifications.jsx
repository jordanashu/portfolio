import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  Brain,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  Lock,
  Palette,
  ShieldCheck,
  TrendingUp,
  Users,
  Wand2,
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { SectionHeading } from './ui/section-heading';
import { SpotlightCard } from './ui/spotlight-card';
import { Badge } from './ui/badge';

const CERT_ICONS = {
  ShieldCheck,
  Award,
  Users,
  Wand2,
  Brain,
  Palette,
  GraduationCap,
  FileSpreadsheet,
  CheckCircle2,
  TrendingUp,
  Layers,
  Lock,
};

export function Certifications() {
  const [activeTab, setActiveTab] = useState('educator');

  const currentList =
    activeTab === 'educator'
      ? certificationsData.educator
      : certificationsData.technical;

  return (
    <section id="certifications" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeading
            eyebrow="05 // Credentials & Achievements"
            icon={Award}
            title="Certifications &"
            highlight="Accreditations"
            description="Verified credentials from Google, CBSE, IIT/NPTEL, NIELIT, Mahattattva Academy, and Great Learning."
          />

          {/* Tab Switcher */}
          <div
            className="inline-flex p-1 rounded-2xl border border-white/10 bg-[#0d1323]/80 backdrop-blur-md self-start lg:self-auto"
            role="tablist"
            aria-label="Certification category"
          >
            {[
              { id: 'educator', label: `Educator (${certificationsData.educator.length})` },
              { id: 'technical', label: `Technical (${certificationsData.technical.length})` },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-active-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/30 via-cyan-400/20 to-violet-500/30 border border-cyan-400/45"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {currentList.map((cert, idx) => {
              const Icon = CERT_ICONS[cert.icon] || Award;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                >
                  <SpotlightCard className="p-6 h-full flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-250">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-11 h-11 rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <Badge variant={idx === 0 && activeTab === 'educator' ? 'cyan' : 'subtle'}>
                          {cert.badge}
                        </Badge>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                        {cert.title}
                      </h3>

                      <div className="mt-1.5 text-xs font-mono text-violet-300">
                        {cert.issuer}
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-white/8 flex items-center justify-between text-[11px] font-mono">
                      <span className="inline-flex items-center gap-1.5 text-emerald-400">
                        <Check className="w-3.5 h-3.5" />
                        <span>Verified Credential</span>
                      </span>
                      <span className="text-slate-500">CV // Ref</span>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
