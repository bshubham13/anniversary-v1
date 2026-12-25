import { useCallback, useRef, useState } from 'react';
import { copy } from '../data/sampleData.js';

/* The sealed opening: a wax seal with the couple's initials.
   Tapping it breaks the seal and the journey begins. */
export default function SealGate({ initials, nameA, nameB, onOpen }) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef(0);

  const handleOpen = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    const wait = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900;
    timer.current = window.setTimeout(() => onOpen(), wait);
  }, [leaving, onOpen]);

  return (
    <div
      className={`seal-gate${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open your anniversary letter"
    >
      <div className="seal-gate-inner">
        <p className="seal-kicker">{copy.seal.kicker}</p>

        <button
          className="seal"
          type="button"
          onClick={handleOpen}
          aria-label={`Open the letter sealed with ${initials}`}
        >
          <span className="seal-ring" aria-hidden="true" />
          <span className="seal-ring seal-ring-outer" aria-hidden="true" />
          <span className="seal-initials" aria-hidden="true">
            {initials}
          </span>
        </button>

        <p className="seal-hint">{leaving ? copy.seal.opening : copy.seal.hint}</p>
        <p className="seal-from">
          {nameA} &amp; {nameB}
        </p>
      </div>
    </div>
  );
}
