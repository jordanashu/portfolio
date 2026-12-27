import { useRef } from 'react';
import { cn } from '../../lib/utils';

export function SpotlightCard({
  children,
  className,
  glass = false,
  beam = false,
  onClick,
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={cn(
        'spotlight-surface rounded-2xl transition-colors duration-300',
        beam ? 'border-beam-ring' : 'spotlight-border',
        glass ? 'surface-card-glass' : 'surface-card',
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
