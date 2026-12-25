import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import SealGate from './SealGate.jsx';
import ProgressRail from './ProgressRail.jsx';
import StageDate from './stages/StageDate.jsx';
import StageSparks from './stages/StageSparks.jsx';
import StageMilestones from './stages/StageMilestones.jsx';
import StageReasons from './stages/StageReasons.jsx';
import StageLetter from './stages/StageLetter.jsx';
import StageRings from './stages/StageRings.jsx';
import StageFinale from './stages/StageFinale.jsx';

import { parseDate, yearsSince, daysSince, formatLongDate } from '../lib/dates.js';
import { setLenis } from '../lib/scroll.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import { copy, milestones as milestoneTemplates, reasons } from '../data/sampleData.js';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  { id: 'stage-date', label: 'Since' },
  { id: 'stage-sparks', label: 'Names' },
  { id: 'stage-milestones', label: 'Years' },
  { id: 'stage-reasons', label: 'Reasons' },
  { id: 'stage-letter', label: 'Letter' },
  { id: 'stage-rings', label: 'Rings' },
  { id: 'stage-finale', label: 'Forever' },
];

function buildModel(payload) {
  const { a, b, d, y, m } = payload;

  const dateObj = parseDate(d);
  const years = dateObj ? yearsSince(d) : Math.max(0, Math.min(99, y || 0));
  const days = dateObj ? daysSince(d) : null;
  const dateLabel = dateObj ? formatLongDate(d) : '';

  const initials = `${(a[0] || '').toUpperCase()} & ${(b[0] || '').toUpperCase()}`;

  /* One milestone per year, at most five. The first is the beginning. */
  const count = Math.max(1, Math.min(milestoneTemplates.length, years + 1));
  const startYear = dateObj ? dateObj.getFullYear() : null;
  const milestones = milestoneTemplates.slice(0, count).map((ms, i) => ({
    ...ms,
    label: startYear ? String(startYear + i) : i === 0 ? 'The beginning' : `Year ${i}`,
  }));

  /* The letter: one line per line break, blank lines become a gap. */
  const lines = [];
  let gap = false;
  for (const raw of m.split('\n')) {
    const line = raw.trim();
    if (!line) {
      gap = true;
      continue;
    }
    lines.push({ text: line, gap });
    gap = false;
  }

  return { a, b, years, days, dateLabel, initials, milestones, lines };
}

export default function Journey({ payload }) {
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const model = useMemo(() => buildModel(payload), [payload]);
  const rootRef = useRef(null);

  const handleOpen = useCallback(() => setOpened(true), []);

  /* Hold the page still while the seal is closed. */
  useEffect(() => {
    if (opened) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [opened]);

  /* Smooth scroll + ScrollTrigger wiring, only once the seal is opened. */
  useEffect(() => {
    if (!opened) return undefined;

    ScrollTrigger.refresh();

    if (reduced) return undefined;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, touchMultiplier: 1.4 });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, [opened, reduced]);

  /* Fonts change the layout a little — re-measure once they land. */
  useEffect(() => {
    if (!document.fonts) return undefined;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="journey" ref={rootRef}>
      <div className="journey-top">
        <span className="journey-brand">
          <span className="brand-emblem small" aria-hidden="true" />
          AquiraCraft
        </span>
        <a className="journey-create" href="./">
          {copy.stages.createOwn}
        </a>
      </div>

      {!opened ? (
        <SealGate
          initials={model.initials}
          nameA={model.a}
          nameB={model.b}
          onOpen={handleOpen}
        />
      ) : null}

      <ProgressRail stages={STAGES} enabled={opened} />

      {/* The stages mount only after the seal is opened, so every reveal
          animation starts when the receiver actually sees it. */}
      {opened ? (
        <main className="journey-main">
          <h1 className="sr-only">
            {model.a} &amp; {model.b} — Our Anniversary
          </h1>
          <StageDate model={model} reduced={reduced} />
          <StageSparks nameA={model.a} nameB={model.b} reduced={reduced} />
          <StageMilestones items={model.milestones} reduced={reduced} />
          <StageReasons items={reasons} reduced={reduced} />
          <StageLetter lines={model.lines} signature={model.a} reduced={reduced} />
          <StageRings reduced={reduced} />
          <StageFinale
            line={copy.stages.finaleLine}
            sub={copy.stages.finaleSub.replace('{a}', model.a).replace('{b}', model.b)}
            reduced={reduced}
          />
        </main>
      ) : null}
    </div>
  );
}
