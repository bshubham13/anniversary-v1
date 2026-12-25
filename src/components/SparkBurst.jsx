import { useEffect, useRef } from 'react';

function makeSprite() {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 248, 226, 1)');
  grad.addColorStop(0.3, 'rgba(240, 205, 120, 0.9)');
  grad.addColorStop(1, 'rgba(240, 205, 120, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return canvas;
}

/* The finale's spark celebration: one burst, then a quiet drift of
   sparks rising through the stage, with a fresh burst every few seconds.
   Pauses off screen and stays off under reduced motion (the parent
   simply does not mount it). */
export default function SparkBurst() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sprite = makeSprite();
    const MAX_PARTICLES = 480;

    let W = 0;
    let H = 0;
    let particles = [];
    let raf = 0;
    let running = false;
    let disposed = false;
    let last = 0;
    let lastBurst = 0;
    let ambientClock = 0;

    const spawnBurst = () => {
      const cx = W / 2;
      const cy = H * 0.5;
      const count = W < 480 ? 80 : 150;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 360;
        particles.push({
          x: cx + Math.cos(angle) * 8,
          y: cy + Math.sin(angle) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          life: 0,
          maxLife: 1.2 + Math.random() * 1.6,
          size: 6 + Math.random() * 9,
          phase: Math.random() * Math.PI * 2,
          twinkle: 1 + Math.random() * 2,
          drag: 0.985,
          gravity: 26,
          ambient: false,
        });
      }
    };

    const spawnAmbient = () => {
      if (particles.length > MAX_PARTICLES) return;
      const count = Math.random() < 0.5 ? 1 : 2;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W,
          y: H + 12,
          vx: (Math.random() - 0.5) * 16,
          vy: -(18 + Math.random() * 44),
          life: 0,
          maxLife: 3.5 + Math.random() * 3,
          size: 5 + Math.random() * 7,
          phase: Math.random() * Math.PI * 2,
          twinkle: 1 + Math.random() * 2,
          drag: 1,
          gravity: 0,
          ambient: true,
        });
      }
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (now) => {
      raf = 0;
      if (!running || disposed) return;

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      const t = now / 1000;

      if (!lastBurst) lastBurst = now - 4200;
      if (now - lastBurst > 5200) {
        spawnBurst();
        lastBurst = now;
      }

      ambientClock += dt;
      while (ambientClock > 0.09) {
        ambientClock -= 0.09;
        spawnAmbient();
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      const next = [];
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) continue;

        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const lifeRatio = 1 - p.life / p.maxLife;
        const alpha = (p.ambient ? 0.7 : 0.95) * lifeRatio * (0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase));

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.drawImage(sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        next.push(p);
      }

      particles = next;
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(tick);
    };

    const play = () => {
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const pause = () => {
      running = false;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(wrap);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) play();
          else pause();
        });
      },
      { threshold: 0.15 }
    );
    intersectionObserver.observe(wrap);

    return () => {
      disposed = true;
      pause();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="sparkburst" ref={wrapRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
