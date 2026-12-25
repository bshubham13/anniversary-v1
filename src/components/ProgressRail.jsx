import { useEffect, useState } from 'react';
import { scrollToTarget } from '../lib/scroll.js';

/* A slim rail of stage dots. The active stage lights up in gold;
   clicking a dot glides to that stage. */
export default function ProgressRail({ stages, enabled }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;
    const sections = stages
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = stages.findIndex((s) => s.id === entry.target.id);
          if (index >= 0) setActive(index);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled, stages]);

  function go(id) {
    const el = document.getElementById(id);
    if (el) scrollToTarget(el);
  }

  return (
    <nav className={`rail${enabled ? ' is-on' : ''}`} aria-label="Journey progress">
      <ol>
        {stages.map((stage, i) => (
          <li key={stage.id}>
            <button
              type="button"
              className={i === active ? 'is-active' : ''}
              onClick={() => go(stage.id)}
              aria-label={stage.label}
              aria-current={i === active ? 'step' : undefined}
            >
              <span className="rail-label">{stage.label}</span>
              <span className="rail-dot" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
