import { Bot, Clock, Database, FileDown, Globe, Sparkles, Terminal, Trophy, Users, Wallet } from 'lucide-react';

export function ProjectVisual({ visualType, accent = '#22d3ee' }) {
  if (visualType === 'sudoku') {
    const miniBoard = [
      '5', '', '8', '', '3', '1',
      '', '9', '', '4', '', '',
      '2', '', '', '6', '7', '',
      '', '3', '4', '', '', '8',
      '9', '', '', '1', '5', '',
      '', '6', '1', '', '2', '4',
    ];
    const leaders = [
      { rank: '1', label: 'Gold', color: 'text-amber-300 border-amber-400/35 bg-amber-500/10' },
      { rank: '2', label: 'Silver', color: 'text-slate-200 border-slate-300/30 bg-slate-400/10' },
      { rank: '3', label: 'Bronze', color: 'text-orange-300 border-orange-400/30 bg-orange-500/10' },
    ];
    return (
      <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-between gap-2.5 overflow-hidden select-none">
        <div
          className="absolute -top-10 -left-10 w-44 h-44 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ background: accent }}
        />
        <div
          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-25 bg-violet-500 pointer-events-none"
        />

        {/* Top HUD Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-cyan-400/30 bg-cyan-950/40 text-cyan-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ROOM • 6-DIGIT
          </span>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.04] border border-white/10">
              <Users className="w-3 h-3 text-cyan-300" />
              50–100+
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.04] border border-white/10">
              <Clock className="w-3 h-3 text-violet-300" />
              Timer
            </span>
          </div>
        </div>

        {/* Main Split: Stylized Sudoku Grid + Live Podium */}
        <div className="relative z-10 grid grid-cols-12 gap-3 flex-1 items-center">
          <div className="col-span-6 grid grid-cols-6 gap-[3px] rounded-xl border border-white/10 bg-[#050811] p-2">
            {miniBoard.map((val, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-[4px] flex items-center justify-center text-[10px] font-mono font-bold ${
                  val
                    ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/20'
                    : 'bg-white/[0.03] border border-white/5'
                }`}
              >
                {val}
              </div>
            ))}
          </div>

          <div className="col-span-6 flex flex-col justify-between gap-2 h-full py-0.5">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-violet-300">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              <span>Live Leaderboard</span>
            </div>
            <div className="space-y-1.5">
              {leaders.map((row) => (
                <div
                  key={row.rank}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-1 text-[10px] font-mono ${row.color}`}
                >
                  <span>#{row.rank} {row.label}</span>
                  <span className="h-1.5 w-10 rounded-full bg-current/35" />
                </div>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 text-[9px] font-mono text-slate-300 bg-white/[0.04] border border-white/10 rounded-md px-2 py-1 self-start">
              <FileDown className="w-3 h-3 text-cyan-300" />
              <span>PDF • Excel • CSV</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'portal') {
    return (
      <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-between overflow-hidden select-none">
        <div
          className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-35 pointer-events-none"
          style={{ background: accent }}
        />
        {/* Browser chrome */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-[#0c1324]/95 overflow-hidden shadow-2xl flex-1 flex flex-col">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-white/[0.03]">
            <span className="w-2 h-2 rounded-full bg-rose-400/70" />
            <span className="w-2 h-2 rounded-full bg-amber-400/70" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
            <div className="ml-2 flex-1 rounded-md bg-[#080b14] px-2.5 py-0.5 text-[10px] font-mono text-cyan-300 flex items-center gap-1.5 border border-white/5 truncate">
              <Globe className="w-3 h-3 shrink-0" />
              <span className="truncate">tanishkaips.com</span>
            </div>
          </div>
          {/* Architectural wireframe portal layout */}
          <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-24 rounded bg-gradient-to-r from-cyan-400/70 to-blue-500/40" />
              <div className="flex gap-1.5">
                <div className="h-2 w-8 rounded bg-white/15" />
                <div className="h-2 w-8 rounded bg-white/15" />
                <div className="h-2 w-10 rounded bg-cyan-400/40" />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-2.5 flex-1 items-stretch">
              <div className="col-span-7 rounded-lg border border-cyan-400/20 bg-gradient-to-br from-blue-500/15 via-cyan-500/5 to-transparent p-2.5 flex flex-col justify-end gap-1.5">
                <div className="h-2.5 w-3/4 rounded bg-white/80" />
                <div className="h-1.5 w-full rounded bg-white/25" />
                <div className="h-1.5 w-2/3 rounded bg-white/20" />
              </div>
              <div className="col-span-5 flex flex-col gap-2">
                <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col justify-center">
                  <span className="text-[11px] font-mono font-bold text-cyan-300">+40%</span>
                  <span className="text-[9px] font-mono text-slate-400">Traffic Lift</span>
                </div>
                <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col justify-center">
                  <span className="text-[10px] font-mono font-semibold text-violet-300">SEO Ready</span>
                  <span className="text-[9px] font-mono text-slate-400">Core Vitals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'chatbot') {
    return (
      <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-center gap-2.5 overflow-hidden select-none">
        <div
          className="absolute -bottom-10 -left-8 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ background: accent }}
        />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
          <span className="inline-flex items-center gap-1.5 text-blue-300">
            <Bot className="w-3.5 h-3.5" />
            <span>GPT-4o-mini Persona Stream</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-blue-500/15 border border-blue-400/25 text-blue-200">
            Active Role
          </span>
        </div>
        <div className="relative z-10 rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.04] p-3 text-[11px] text-slate-300 max-w-[88%]">
          Explain recursion simply for Grade 8 students.
        </div>
        <div className="relative z-10 self-end rounded-xl rounded-tr-sm border border-cyan-400/25 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 p-3 text-[11px] text-cyan-100 max-w-[92%]">
          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-cyan-300 mb-1 uppercase">
            <Sparkles className="w-2.5 h-2.5" /> AI Tutor Persona
          </span>
          <p className="leading-snug text-slate-200">
            Think of nested Russian dolls — open one until you reach the smallest doll (base case).
          </p>
        </div>
      </div>
    );
  }

  if (visualType === 'rag') {
    const steps = ['PDF Docs', 'Chunks', 'ChromaDB', 'Cited Answer'];
    return (
      <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-center gap-4 overflow-hidden select-none">
        <div
          className="absolute top-0 right-1/4 w-44 h-44 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ background: accent }}
        />
        <div className="relative z-10 flex items-center gap-2 text-[10px] font-mono text-violet-300">
          <Database className="w-3.5 h-3.5" />
          <span>Semantic Retrieval Pipeline</span>
        </div>
        <div className="relative z-10 grid grid-cols-4 gap-2 items-center">
          {steps.map((step, i) => (
            <div
              key={step}
              className="rounded-xl border border-violet-400/25 bg-violet-950/30 px-2 py-3 text-center flex flex-col items-center gap-1.5"
            >
              <span className="text-[9px] font-mono text-violet-300">0{i + 1}</span>
              <span className="text-[10px] font-medium text-white leading-tight">{step}</span>
            </div>
          ))}
        </div>
        <div className="relative z-10 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />
        </div>
      </div>
    );
  }

  if (visualType === 'edtech') {
    return (
      <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-between gap-2.5 overflow-hidden select-none">
        <div
          className="absolute -top-8 left-1/3 w-36 h-36 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ background: accent }}
        />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-cyan-300">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            <span>classroom_lab.py</span>
          </span>
          <span className="text-slate-400">Grades 6–10</span>
        </div>
        <div className="relative z-10 rounded-xl border border-white/10 bg-[#050811] p-3 font-mono text-[10px] leading-relaxed text-slate-300">
          <div>
            <span className="text-violet-400">from</span> teachable <span className="text-violet-400">import</span> VisionModel
          </div>
          <div>
            model = VisionModel(<span className="text-cyan-300">&quot;student_lab&quot;</span>)
          </div>
          <div className="text-emerald-400/90"># 100+ learners • 95%+ engagement</div>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {['Teachable ML', 'Python', 'Scratch'].map((pill) => (
            <div
              key={pill}
              className="rounded-lg border border-cyan-400/20 bg-cyan-950/30 py-1.5 text-center text-[10px] font-mono text-cyan-200"
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Web3 default
  return (
    <div className="relative h-full w-full bg-[#090f1d] p-4 flex flex-col justify-between gap-3 overflow-hidden select-none">
      <div
        className="absolute -bottom-10 right-0 w-44 h-44 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: accent }}
      />
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-indigo-300">
        <span className="inline-flex items-center gap-1.5">
          <Wallet className="w-3.5 h-3.5" />
          <span>Web3 RPC Interface</span>
        </span>
        <span className="px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-400/25">
          Ethers.js
        </span>
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="text-[9px] font-mono text-slate-400 uppercase">Network</div>
          <div className="text-xs font-mono font-semibold text-white mt-1">EVM Provider</div>
        </div>
        <div className="rounded-xl border border-indigo-400/25 bg-indigo-950/30 p-3">
          <div className="text-[9px] font-mono text-indigo-300 uppercase">Contracts</div>
          <div className="text-xs font-mono font-semibold text-white mt-1">Web3.js Hooks</div>
        </div>
      </div>
      <div className="relative z-10 flex items-center gap-1.5">
        {[35, 58, 42, 76, 62, 88, 70].map((h, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t bg-gradient-to-t from-blue-500/30 to-violet-400/75"
            style={{ height: `${Math.round(h * 0.36)}px` }}
          />
        ))}
      </div>
    </div>
  );
}
