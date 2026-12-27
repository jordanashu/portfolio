import { useEffect, useRef } from 'react';
import { createScope, createTimeline } from 'animejs';
import { useReducedMotion } from '../hooks/useMediaQuery';

export function Loader({ onComplete }) {
  const rootRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.add('.loader-mark', {
        opacity: [0, 1],
        scale: [0.84, 1],
        duration: 280,
        ease: 'outCubic',
      })
        .add(
          '.loader-bar',
          {
            scaleX: [0, 1],
            duration: 360,
            ease: 'inOutCubic',
          },
          '-=140'
        )
        .add('.loader-shell', {
          opacity: [1, 0],
          duration: 260,
          ease: 'outQuad',
        });
    });

    // Hard safety cap so content is never delayed
    const safetyTimer = window.setTimeout(() => onComplete?.(), 950);

    return () => {
      window.clearTimeout(safetyTimer);
      scope.revert();
    };
  }, [onComplete, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={rootRef}
      className="loader-shell fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B14] pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="loader-mark flex flex-col items-center gap-4 opacity-0">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 via-violet-500 to-cyan-400 p-[1.5px] shadow-[0_0_32px_rgba(34,211,238,0.3)]">
          <div className="w-full h-full rounded-[14px] bg-[#080B14] flex items-center justify-center font-mono font-bold text-lg tracking-tight">
            <span className="text-cyan-400">A</span>
            <span className="text-violet-400">K</span>
          </div>
        </div>

        <div className="text-center">
          <div className="font-mono text-sm font-bold tracking-[0.22em] text-white">
            ASHU<span className="text-cyan-400">.DEV</span>
          </div>
          <div className="mt-2 h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
            <div className="loader-bar h-full w-full origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
