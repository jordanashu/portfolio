import { Mail } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#060911]/90 backdrop-blur-md py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 p-[1px]">
              <div className="w-full h-full rounded-[7px] bg-[#080B14] flex items-center justify-center font-mono text-[11px] font-bold">
                <span className="text-cyan-400">A</span>
                <span className="text-violet-400">K</span>
              </div>
            </div>
            <div>
              <div className="font-mono text-sm font-bold tracking-wider text-white">
                ASHU<span className="text-cyan-400">.DEV</span>
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                AI Educator &amp; Full Stack Developer
              </div>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-xs font-mono text-slate-400 text-center">
            &copy; {CURRENT_YEAR} {personalData.name}. All rights reserved.
          </p>

          {/* Verified Socials */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalData.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg border border-white/8 bg-white/[0.03] text-slate-400 hover:text-cyan-300 hover:border-cyan-400/35 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={personalData.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg border border-white/8 bg-white/[0.03] text-slate-400 hover:text-violet-300 hover:border-violet-400/35 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalData.links.email}
              aria-label="Send Email"
              className="p-2 rounded-lg border border-white/8 bg-white/[0.03] text-slate-400 hover:text-blue-300 hover:border-blue-400/35 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
