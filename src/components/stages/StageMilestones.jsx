import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PhotoFrame from '../PhotoFrame.jsx';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 3 — the years as glowing milestones, each with a glass photo frame. */
export default function StageMilestones({ items, reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.ms-head > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.ms-head', start: 'top 80%' },
      });

      gsap.utils.toArray('.milestone').forEach((card) => {
        gsap.from(card, {
          y: 56,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 82%' },
        });

        const frame = card.querySelector('.photo-frame');
        if (frame) {
          gsap.to(frame, {
            yPercent: -7,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced, items]);

  return (
    <section className="stage stage-milestones" id="stage-milestones" ref={ref}>
      <div className="stage-inner">
        <header className="ms-head">
          <p className="stage-kicker">{copy.stages.milestonesKicker}</p>
          <h2 className="stage-title">{copy.stages.milestonesTitle}</h2>
        </header>

        <ol className="milestones">
          {items.map((ms, i) => (
            <li className={`milestone${i % 2 ? ' milestone-alt' : ''}`} key={`${ms.title}-${i}`}>
              <div className="milestone-art">
                <PhotoFrame index={i} label={ms.label} />
              </div>
              <div className="milestone-copy">
                <p className="milestone-num">Milestone {String(i + 1).padStart(2, '0')}</p>
                <h3 className="milestone-title">{ms.title}</h3>
                <p className="milestone-caption">{ms.caption}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
