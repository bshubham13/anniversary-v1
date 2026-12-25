import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 5 — the letter, one line at a time, as the page is scrolled. */
export default function StageLetter({ lines, signature, reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.letter-head > *', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.letter-head', start: 'top 82%' },
      });

      gsap.fromTo(
        '.letter-line',
        { opacity: 0.12, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: {
            trigger: '.letter-card',
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 1,
          },
        }
      );

      gsap.from('.letter-sign', {
        opacity: 0,
        y: 14,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.letter-card', start: 'bottom 88%' },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="stage stage-letter" id="stage-letter" ref={ref}>
      <div className="stage-inner">
        <header className="letter-head">
          <p className="stage-kicker">{copy.stages.letterKicker}</p>
          <h2 className="stage-title">{copy.stages.letterTitle}</h2>
        </header>

        <article className="letter-card">
          <div className="letter-lines">
            {lines.map((line, i) => (
              <p
                key={`${i}-${line.text.slice(0, 12)}`}
                className={`letter-line${line.gap ? ' letter-line-gap' : ''}`}
              >
                {line.text}
              </p>
            ))}
          </div>
          <p className="letter-sign">— {signature}</p>
        </article>
      </div>
    </section>
  );
}
