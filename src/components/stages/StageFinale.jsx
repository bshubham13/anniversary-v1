import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SparkBurst from '../SparkBurst.jsx';
import { brand, copy } from '../../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

/* Stage 7 — the finale: "Every year, I choose you", a spark
   celebration, and a replay. */
export default function StageFinale({ line, sub, reduced }) {
  const ref = useRef(null);
  const words = line.split(' ');

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.finale-word', {
        y: 44,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 62%' },
      });

      gsap.from('.finale-sub', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 55%' },
      });

      gsap.from('.finale-actions, .finale-footer', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 45%' },
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  function replay() {
    window.location.reload();
  }

  return (
    <section className="stage stage-finale" id="stage-finale" ref={ref}>
      {!reduced ? <SparkBurst /> : null}

      <div className="stage-inner finale-inner">
        <h2 className="finale-line">
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className="finale-word">{word}</span>
              {i < words.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
        </h2>

        <p className="finale-sub">{sub}</p>

        <div className="finale-actions">
          <button className="btn btn-gold" type="button" onClick={replay}>
            {copy.stages.replay}
          </button>
          <a className="btn btn-ghost" href="./">
            {copy.stages.createOwn}
          </a>
        </div>

        <footer className="finale-footer">
          <span>{copy.stages.craftedBy}</span>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <span aria-hidden="true">·</span>
          <span className="build-stamp">
            {brand.version} · built {brand.built}
          </span>
        </footer>
      </div>
    </section>
  );
}
