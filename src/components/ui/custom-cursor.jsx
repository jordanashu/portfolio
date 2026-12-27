import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useCanHover, useReducedMotion } from '../../hooks/useMediaQuery';

export function CustomCursor() {
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!canHover || prefersReduced) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]')
      );
      setHovering(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, [canHover, prefersReduced, cursorX, cursorY]);

  if (!canHover || prefersReduced) return null;

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Precision inner dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.4 : 1 }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
      {/* Trailing magnetic ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? (hovering ? 0.9 : 0.45) : 0,
          scale: hovering ? 1.85 : 1,
        }}
        transition={{ duration: 0.22 }}
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border border-cyan-400/70 bg-blue-500/10 backdrop-blur-[1px]"
      />
    </div>
  );
}
