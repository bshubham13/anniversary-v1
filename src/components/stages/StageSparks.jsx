import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SparkText from '../SparkText.jsx';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 2 — the couple's names gather out of golden sparks. */
export default function StageSparks({ nameA, nameB, reduced }) {
  const ref = useRef(null);
  const text = `${nameA} & ${nameB}`;

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.sparks-reveal', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="stage stage-sparks" id="stage-sparks" ref={ref}>
      <div className="stage-inner sparks-inner">
        <p className="stage-kicker sparks-reveal">{copy.stages.sparksKicker}</p>

        <div className="sparks-wrap sparks-reveal">
          {reduced ? (
            <p className="sparks-fallback">{text}</p>
          ) : (
            <SparkText text={text} />
          )}
          <h2 className="sr-only">{text}</h2>
        </div>

        <p className="sparks-sub sparks-reveal">{copy.stages.sparksSub}</p>
      </div>
    </section>
  );
}
