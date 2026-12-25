import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 4 — reasons I would choose you again. Each card is sealed
   until it is tapped, then turns over to show its reason. */
export default function StageReasons({ items, reduced }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(() => items.map(() => false));
  const allOpen = open.every(Boolean);

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.reasons-head > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.reasons-head', start: 'top 80%' },
      });

      gsap.from('.reason-card', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.reasons-grid', start: 'top 82%' },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  const toggle = (index) =>
    setOpen((prev) => prev.map((value, i) => (i === index ? !value : value)));

  const toggleAll = () => setOpen(items.map(() => !allOpen));

  return (
    <section className="stage stage-reasons" id="stage-reasons" ref={ref}>
      <div className="stage-inner">
        <header className="reasons-head">
          <p className="stage-kicker">{copy.stages.reasonsKicker}</p>
          <h2 className="stage-title">{copy.stages.reasonsTitle}</h2>
          <p className="reasons-hint">{copy.stages.reasonsHint}</p>
        </header>

        <ul className="reasons-grid">
          {items.map((reason, i) => (
            <li key={reason}>
              <button
                type="button"
                className={`reason-card${open[i] ? ' is-open' : ''}`}
                onClick={() => toggle(i)}
                aria-expanded={open[i]}
              >
                <span className="reason-inner">
                  <span className="reason-face reason-front" aria-hidden={open[i]}>
                    <span className="reason-no">No. {String(i + 1).padStart(2, '0')}</span>
                    <span className="reason-mark" aria-hidden="true">
                      ✦
                    </span>
                    <span className="reason-tap">{copy.stages.reasonsHint}</span>
                  </span>
                  <span className="reason-face reason-back" aria-hidden={!open[i]}>
                    <span className="reason-text">{reason}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="reasons-foot">
          <button type="button" className="link-btn" onClick={toggleAll}>
            {allOpen ? copy.stages.reasonsHideAll : copy.stages.reasonsRevealAll}
          </button>
        </div>
      </div>
    </section>
  );
}
