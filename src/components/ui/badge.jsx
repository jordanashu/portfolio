import { cn } from '../../lib/utils';

const badgeVariants = {
  default: 'bg-slate-800/70 border-slate-400/15 text-slate-200',
  cyan: 'bg-cyan-950/60 border-cyan-400/30 text-cyan-200',
  blue: 'bg-blue-950/60 border-blue-400/30 text-blue-200',
  violet: 'bg-violet-950/60 border-violet-400/30 text-violet-200',
  emerald: 'bg-emerald-950/60 border-emerald-400/30 text-emerald-200',
  subtle: 'bg-white/[0.04] border-white/10 text-slate-300',
};

export function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono tracking-wide',
        badgeVariants[variant] || badgeVariants.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
