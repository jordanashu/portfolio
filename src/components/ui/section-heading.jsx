import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  description,
  align = 'left',
  className,
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0.9, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex flex-col',
        isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'items-start max-w-3xl',
        className
      )}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-950/35 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-cyan-300 mb-4">
        {Icon && <Icon className="w-3.5 h-3.5 text-cyan-400" />}
        <span>{eyebrow}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
        {title}{' '}
        {highlight && <span className="text-gradient-ai">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}

      <div
        className={cn(
          'mt-6 h-[1px] w-28 bg-gradient-to-r from-cyan-400 via-blue-500 to-transparent',
          isCentered && 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-40'
        )}
      />
    </motion.div>
  );
}
