import { motion } from 'motion/react';
import {
  Brain,
  Code2,
  MapPin,
  Server,
  Sparkles,
  User2,
} from 'lucide-react';
import {
  aboutHighlights,
  personalData,
} from '../data/portfolioData';
import { SectionHeading } from './ui/section-heading';
import { SpotlightCard } from './ui/spotlight-card';
import { Badge } from './ui/badge';

const pillarIcons = { Brain, Code2, Server };

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="01 // About Me"
          icon={User2}
          title="Bridging"
          highlight="AI Education & Full-Stack Craft."
          description="Three years of combining computer science pedagogy, modern web engineering, and institutional ERP operations to prepare students and schools for an AI-first future."
          className="mb-14"
        />

        {/* Editorial Narrative Card (Full Width) */}
        <motion.div
          initial={{ opacity: 0.9, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="mb-6"
        >
          <SpotlightCard glass beam className="p-7 sm:p-9 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <Badge variant="cyan">3+ Years Experience</Badge>
              <Badge variant="subtle">
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span>{personalData.location}</span>
              </Badge>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 max-w-3xl">
              Turning complex AI concepts into clear classroom wins and live software.
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              <p>
                As an <strong className="text-white font-semibold">AI Teacher &amp; ERP Coordinator</strong> at{' '}
                <span className="text-cyan-200">{personalData.currentOrg}</span>, I design hands-on
                CBSE/IB-aligned lessons around Python, Machine Learning, and Generative AI — helping
                100+ students across grades 6–10 build real projects and achieve 95%+ engagement.
              </p>
              <p>
                Beyond the classroom, I train fellow educators in district-level AI awareness workshops,
                administer the <strong className="text-white font-semibold">Edunext ERP</strong> across
                500+ student and staff records, and engineer responsive web experiences that blend
                clean architecture with measurable impact — including a 40% increase in school portal
                traffic through redesign and SEO.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="mt-8 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {aboutHighlights.map((item) => {
                const Icon = pillarIcons[item.icon] || Sparkles;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/8 bg-white/[0.025] p-4 sm:p-5"
                  >
                    <Icon className="w-5 h-5 text-cyan-300 mb-2.5" />
                    <div className="text-[10px] font-mono uppercase tracking-wider text-violet-300">
                      {item.tag}
                    </div>
                    <div className="text-sm font-semibold text-white mt-1 leading-snug">
                      {item.title}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Verified Impact Metrics Strip */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {personalData.stats.map((stat, idx) => (
            <SpotlightCard key={stat.label} className="p-4 sm:p-5">
              <motion.div
                initial={{ opacity: 0.92, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <div className="text-2xl sm:text-3xl font-bold font-mono text-gradient-ai tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-white mt-1.5">{stat.label}</div>
                <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                  {stat.description}
                </div>
              </motion.div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
