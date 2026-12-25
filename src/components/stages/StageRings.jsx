import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 6 — the one pinned scene: two golden rings drift together
   into one, scrubbed by the scroll position. */
export default function StageRings({ reduced }) {
  const ref = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const scene = sceneRef.current;
    if (!scene) return undefined;

    const ctx = gsap.context(() => {
      const startSep = Math.min(170, Math.max(70, window.innerWidth * 0.14));
      const proxy = { sep: startSep, glow: 0 };

      const apply = () => {
        scene.style.setProperty('--sep', `${proxy.sep}px`);
        scene.style.setProperty('--glow', proxy.glow.toFixed(3));
      };
      apply();

      gsap.to(proxy, {
        sep: 0,
        glow: 1,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
        onUpdate: apply,
      });

      gsap.from('.rings-caption', {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="stage stage-rings" id="stage-rings" ref={ref}>
      <div className="rings-sticky">
        <div className="rings-scene" ref={sceneRef}>
          <div className="rings-glow" aria-hidden="true" />

          <div className="rings-rings" aria-hidden="true">
            <svg className="ring ring-left" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="ringGoldA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f9ecc0" />
                  <stop offset="0.45" stopColor="#d4a94a" />
                  <stop offset="1" stopColor="#7c5f1a" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="72" fill="none" stroke="url(#ringGoldA)" strokeWidth="11" />
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="2"
                strokeDasharray="16 58"
              />
            </svg>

            <svg className="ring ring-right" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="ringGoldB" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f9ecc0" />
                  <stop offset="0.45" stopColor="#d4a94a" />
                  <stop offset="1" stopColor="#7c5f1a" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="72" fill="none" stroke="url(#ringGoldB)" strokeWidth="11" />
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="2"
                strokeDasharray="16 58"
              />
            </svg>
          </div>

          <p className="rings-caption">{copy.stages.ringsCaption}</p>
        </div>
      </div>
    </section>
  );
}
