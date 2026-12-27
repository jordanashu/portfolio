import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, ExternalLink, FolderGit2, Sparkles, X } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './ui/section-heading';
import { SpotlightCard } from './ui/spotlight-card';
import { Badge } from './ui/badge';

const CATEGORIES = [
  'All',
  'Full-Stack & EdTech',
  'Generative AI',
  'AI & Vector Search',
  'Blockchain',
];

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === filter);

  // Escape key & scroll lock for modal
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <SectionHeading
            eyebrow="03 // Featured Work"
            icon={FolderGit2}
            title="Selected"
            highlight="Projects & Systems"
            description="Production educational portals, Generative AI assistants, vector retrieval pipelines, and classroom coding environments built with real users in mind."
          />

          <p className="text-[11px] font-mono text-slate-400 self-start lg:self-auto">
            Visual previews are stylized architectural representations of each project.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = filter === category;
            const count =
              category === 'All'
                ? projectsData.length
                : projectsData.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(category)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono transition-colors cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-100 border border-white/10 bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/30 via-cyan-400/20 to-violet-500/30 border border-cyan-400/45"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span className="relative z-10 text-[10px] px-1.5 py-0.5 rounded bg-black/30 text-slate-300">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bento Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              // Balanced 12-column Bento rhythm for All 6 projects: 6/6, 7/5, 6/6
              const bentoAllSpans = [
                'lg:col-span-6',
                'lg:col-span-6',
                'lg:col-span-7',
                'lg:col-span-5',
                'lg:col-span-6',
                'lg:col-span-6',
              ];
              const spanClass =
                filter === 'All'
                  ? bentoAllSpans[idx] || 'lg:col-span-6'
                  : filteredProjects.length === 1
                  ? 'lg:col-span-8'
                  : 'lg:col-span-6';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={spanClass}
                >
                  <SpotlightCard
                    beam={project.live !== null}
                    className="h-full flex flex-col overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
                  >
                    {/* Visual Header */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      data-cursor="interactive"
                      className={`w-full ${
                        filter === 'All' && idx < 2 ? 'h-56 sm:h-60' : 'h-48'
                      } border-b border-white/8 overflow-hidden cursor-pointer transition-transform duration-500`}
                    >
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <ProjectVisual
                          visualType={project.visualType}
                          accent={project.accent}
                        />
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <Badge variant={project.live ? 'cyan' : 'subtle'}>
                            {project.category}
                          </Badge>
                          {project.live && (
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Live Site
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                          {project.title}
                        </h3>

                        <p className="mt-1.5 text-[11px] font-mono text-cyan-300/90">
                          {project.stats}
                        </p>

                        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                          {project.shortDesc}
                        </p>
                      </div>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/8 text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Footer (Strictly real links only!) */}
                    <div className="px-6 py-4 bg-black/25 border-t border-white/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.githubLabel || 'GitHub'} for ${project.title}`}
                            title={project.githubLabel || 'GitHub'}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-white/25 text-[11px] font-mono transition-colors"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">GitHub</span>
                          </a>
                        )}

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Visit live website for ${project.title}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold text-[11px] font-mono hover:brightness-110 transition-all"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#04060d]/85 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl surface-card border border-cyan-400/35 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="h-44 sm:h-52 border-b border-white/10">
                <ProjectVisual
                  visualType={selectedProject.visualType}
                  accent={selectedProject.accent}
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="cyan">{selectedProject.category}</Badge>
                    <span className="text-[11px] font-mono text-slate-400">
                      {selectedProject.stats}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold text-white leading-snug"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.fullDesc}
                </p>

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="mt-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                      Key Highlights
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.025] p-2.5 text-xs text-slate-200 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Technology Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  {!selectedProject.live ? (
                    <span className="text-[11px] font-mono text-slate-500">
                      No public live demo URL published yet.
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-emerald-300">
                      Live production URL verified
                    </span>
                  )}

                  <div className="flex items-center gap-2.5 ml-auto">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/10 text-xs font-mono text-white transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>{selectedProject.githubLabel || 'GitHub'}</span>
                      </a>
                    )}
                    {selectedProject.live && (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-xs font-mono font-semibold text-slate-950 hover:brightness-110 transition-all"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
