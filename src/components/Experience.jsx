import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Binary,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  MapPin,
  Network,
  Server,
} from 'lucide-react';
import { courseworkData, educationData, experienceData } from '../data/portfolioData';
import { SectionHeading } from './ui/section-heading';
import { SpotlightCard } from './ui/spotlight-card';
import { Badge } from './ui/badge';

const COURSE_ICONS = { Code2, Database, Binary, Cpu, Network, Server };

export function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 75%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section id="experience" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="02 // Experience & Education"
          icon={Briefcase}
          title="Career Timeline &"
          highlight="Academic Foundation"
          description="From leading AI education and school ERP systems to front-end engineering internships and postgraduate computing degrees."
          className="mb-14"
        />

        {/* Scroll-linked Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10 space-y-8 mb-16">
          {/* Base rail */}
          <div
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
            aria-hidden="true"
          />
          {/* Glowing Motion progress spine */}
          <motion.div
            style={{ scaleY: spineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_14px_rgba(34,211,238,0.65)]"
            aria-hidden="true"
          />

          {experienceData.map((role, idx) => (
            <motion.div
              key={`${role.role}-${role.organization}`}
              initial={{ opacity: 0.9, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.01 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative group"
            >
              {/* Timeline marker dot */}
              <div className="absolute -left-[25px] sm:-left-[33px] top-7 w-4 h-4 rounded-full bg-[#080B14] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.6)] group-hover:scale-125 transition-transform">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
              </div>

              <SpotlightCard glass={idx === 0} beam={idx === 0} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant={idx === 0 ? 'cyan' : 'violet'}>{role.badge}</Badge>
                      <span className="text-[11px] font-mono text-slate-400">{role.type}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {role.role}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-slate-300 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{role.period}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200 mb-5">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span>{role.organization}</span>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {role.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/8 flex flex-wrap gap-1.5">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/8 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Academic Degrees Detailed Cards + Coursework */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Academic Qualifications &amp; Coursework
              </h3>
              <p className="text-xs text-slate-400">
                Postgraduate MCA &amp; Undergraduate BCA Computing Foundation
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0.9, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
              >
                <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <Badge variant="violet">{edu.level}</Badge>
                      <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-violet-300" />
                        {edu.date}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white leading-snug">{edu.degree}</h4>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5 text-cyan-300 font-medium">
                        <Building2 className="w-3.5 h-3.5" />
                        {edu.institution}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                    </div>

                    <div className="mt-4">
                      <Badge variant="cyan">{edu.scoreBadge}</Badge>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/8">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Curriculum Highlights</span>
                      </div>
                      <ul className="space-y-2">
                        {edu.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <SpotlightCard glass className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Undergraduate Coursework (BCA Curriculum)</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {courseworkData.length} Foundation Subjects
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {courseworkData.map((course) => {
                const Icon = COURSE_ICONS[course.icon] || Layers;
                return (
                  <div
                    key={course.name}
                    className="rounded-xl border border-white/8 bg-white/[0.03] hover:border-cyan-400/35 p-3.5 text-center flex flex-col items-center justify-center gap-2 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-cyan-300" />
                    <span className="text-[11px] font-mono text-slate-200 leading-snug">
                      {course.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
