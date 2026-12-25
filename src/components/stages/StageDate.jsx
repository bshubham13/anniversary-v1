import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 1 — "Since <date>": the date, and the years and days counted out. */
export default function StageDate({ model, reduced }) {
  const ref = useRef(null);
  const { dateLabel, years, days } = model;

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.date-reveal', {
        y: 44,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 72%' },
      });

      const animateCount = (selector, to) => {
        if (!to) return;
        const el = ref.current.querySelector(selector);
        if (!el) return;
        el.textContent = '0';
        const proxy = { value: 0 };
        gsap.to(proxy, {
          value: to,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 72%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(proxy.value).toLocaleString('en-US');
          },
        });
      };

      animateCount('[data-count="years"]', years);
      animateCount('[data-count="days"]', days);
    }, ref);

    return () => ctx.revert();
  }, [reduced, years, days]);

  return (
    <section className="stage stage-date" id="stage-date" ref={ref}>
      <div className="stage-inner date-inner">
        <p className="stage-kicker date-reveal">{copy.stages.since}</p>

        {dateLabel ? <p className="date-big date-reveal">{dateLabel}</p> : null}

        <p className="date-count date-reveal">
          <span className="count-num" data-count="years">
            {years.toLocaleString('en-US')}
          </span>{' '}
          {years === 1 ? 'year' : 'years'}
          {days !== null ? (
            <>
              <span className="count-sep" aria-hidden="true">
                ·
              </span>
              <span className="count-num" data-count="days">
                {days.toLocaleString('en-US')}
              </span>{' '}
              days
            </>
          ) : null}{' '}
          together
        </p>
      </div>
    </section>
  );
}
