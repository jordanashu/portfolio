import { cn } from '../../lib/utils';

const variants = {
  primary:
    'btn-sheen bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-slate-950 font-semibold shadow-[0_10px_30px_-10px_rgba(34,211,238,0.55)] hover:shadow-[0_14px_38px_-8px_rgba(59,130,246,0.65)]',
  secondary:
    'bg-[#101625]/90 text-slate-100 border border-slate-400/20 hover:border-cyan-400/45 hover:bg-[#151e34] hover:text-white',
  outline:
    'bg-transparent text-cyan-300 border border-cyan-400/35 hover:bg-cyan-400/10 hover:border-cyan-300/70 hover:text-white',
  ghost:
    'bg-transparent text-slate-300 hover:text-white hover:bg-white/6',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-sm rounded-xl gap-2.5',
  icon: 'p-2.5 rounded-xl',
};

export function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
