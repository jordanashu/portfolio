import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

export function NeuralBackground() {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isNarrow = width < 768;
    const nodeCount = isNarrow ? 26 : 52;
    const linkDist = isNarrow ? 120 : 155;

    const pointer = { x: -9999, y: -9999 };
    let nodes = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedNodes = () => {
      const palette = [
        'rgba(34, 211, 238, 0.72)',
        'rgba(59, 130, 246, 0.72)',
        'rgba(139, 92, 246, 0.65)',
      ];
      nodes = Array.from({ length: nodeCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.9,
        color: palette[i % palette.length],
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        const pdx = pointer.x - n.x;
        const pdy = pointer.y - n.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 190 && pDist > 1) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - pDist / 190) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = m.x - n.x;
          const dy = m.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.11;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        const pulse = 0.7 + 0.3 * Math.sin(time * 0.0014 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    seedNodes();
    rafId = requestAnimationFrame(draw);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [prefersReduced]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#080B14]" />

      <div
        className="absolute inset-0 bg-ai-grid opacity-70"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 30%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 30%, #000 35%, transparent 100%)',
        }}
      />

      <div className="orb-drift-a absolute -top-32 -left-24 w-[36rem] h-[36rem] rounded-full bg-blue-600/12 blur-[140px]" />
      <div className="orb-drift-b absolute top-1/4 -right-32 w-[34rem] h-[34rem] rounded-full bg-violet-600/12 blur-[145px]" />
      <div className="absolute bottom-0 left-1/3 w-[38rem] h-[26rem] rounded-full bg-cyan-500/8 blur-[140px]" />

      {!prefersReduced && <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />}
    </div>
  );
}
