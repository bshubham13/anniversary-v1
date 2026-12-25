import { useEffect, useRef } from 'react';

/* A soft golden spark sprite, drawn once and reused for every particle. */
function makeSprite() {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 246, 220, 1)');
  grad.addColorStop(0.3, 'rgba(240, 205, 120, 0.9)');
  grad.addColorStop(1, 'rgba(240, 205, 120, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return canvas;
}

/* Golden sparks that gather into the couple's names.
   The text is sampled from an offscreen canvas, so any names work.
   DPR is capped at 2, the particle count is capped, and the loop
   stops whenever the stage is off screen. */
export default function SparkText({ text }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sprite = makeSprite();
    const fontFamily = '"Cormorant Garamond", Georgia, "Times New Roman", serif';

    let W = 0;
    let H = 0;
    let particles = [];
    let raf = 0;
    let running = false;
    let started = false;
    let startTime = 0;
    let disposed = false;

    const build = () => {
      if (!W || !H) return;

      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const octx = off.getContext('2d');
      if (!octx) return;

      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      let fontSize = Math.min(H * 0.46, W * 0.2);
      octx.font = `600 ${fontSize}px ${fontFamily}`;
      const measured = octx.measureText(text).width || 1;
      const maxWidth = W * 0.92;
      if (measured > maxWidth) {
        fontSize *= maxWidth / measured;
        octx.font = `600 ${fontSize}px ${fontFamily}`;
      }

      octx.fillStyle = '#fff';
      octx.fillText(text, W / 2, H / 2);

      const data = octx.getImageData(0, 0, W, H).data;
      const step = 3;
      const points = [];
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 140) points.push({ x, y });
        }
      }

      const maxCount = W < 480 ? 900 : 2400;
      let chosen = points;
      if (points.length > maxCount) {
        for (let i = points.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [points[i], points[j]] = [points[j], points[i]];
        }
        chosen = points.slice(0, maxCount);
      }

      particles = chosen.map((p) => {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.max(W, H) * (0.35 + Math.random() * 0.55);
        return {
          x: W / 2 + Math.cos(angle) * dist,
          y: H / 2 + Math.sin(angle) * dist,
          tx: p.x,
          ty: p.y,
          size: (W < 480 ? 5 : 6) + Math.random() * (W < 480 ? 5 : 6),
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.3,
        };
      });

      if (started) startTime = performance.now();
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      if (nextW === W && nextH === H) return;

      W = nextW;
      H = nextH;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const tick = (now) => {
      raf = 0;
      if (!running || disposed) return;

      const t = now / 1000;
      const progress = started ? Math.min(1, (now - startTime) / 1400) : 0;
      const ease = 1 - Math.pow(1 - progress, 3);

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += (p.tx - p.x) * 0.055;
        p.y += (p.ty - p.y) * 0.055;

        const twinkle = 0.55 + 0.45 * Math.sin(t * p.speed * 2 + p.phase);
        const alpha = (0.2 + 0.8 * ease) * twinkle;
        const fx = p.x + Math.sin(t * 0.7 + p.phase) * 0.7 * ease;
        const fy = p.y + Math.cos(t * 0.6 + p.phase) * 0.7 * ease;

        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, fx - p.size / 2, fy - p.size / 2, p.size, p.size);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(tick);
    };

    const play = () => {
      running = true;
      if (!started) {
        started = true;
        startTime = performance.now();
      }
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

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (running && !raf) play();
    });
    resizeObserver.observe(wrap);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) play();
          else pause();
        });
      },
      { threshold: 0.2 }
    );
    intersectionObserver.observe(wrap);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!disposed) build();
      });
    }

    return () => {
      disposed = true;
      pause();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [text]);

  return (
    <div className="sparktext" ref={wrapRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
