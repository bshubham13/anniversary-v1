import { useMemo, useState } from 'react';
import { copy } from '../data/sampleData.js';
import { encodePayload } from '../lib/codec.js';
import { parseDate, yearsSince } from '../lib/dates.js';

const MAX_NAME = 30;
const MAX_MESSAGE = 1200;

function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function CreatorForm() {
  const [nameA, setNameA] = useState('');
  const [nameB, setNameB] = useState('');
  const [date, setDate] = useState('');
  const [manual, setManual] = useState(false);
  const [yearsInput, setYearsInput] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);

  const autoYears = useMemo(() => {
    const d = parseDate(date);
    return d ? yearsSince(date) : null;
  }, [date]);

  const years = manual ? Math.max(0, Math.min(99, parseInt(yearsInput, 10) || 0)) : autoYears;

  function handleCreate(event) {
    event.preventDefault();
    const a = nameA.trim();
    const b = nameB.trim();
    const m = message.trim();

    if (!a || !b) return setError('Please enter both names.');
    if (a.length > MAX_NAME || b.length > MAX_NAME) {
      return setError(`Names should be ${MAX_NAME} characters or fewer.`);
    }
    if (!manual && !date) {
      return setError('Please pick your anniversary date, or switch to entering years manually.');
    }
    if (manual && !yearsInput) return setError('Please enter the number of years together.');
    if (!m) return setError('Please write a short message — it becomes the letter.');
    if (m.length > MAX_MESSAGE) return setError(`The message should be ${MAX_MESSAGE} characters or fewer.`);

    const payload = { a, b, d: manual ? '' : date, y: years ?? 0, m };
    const url = new URL(window.location.href);
    url.search = `?e=${encodePayload(payload)}`;
    url.hash = '';

    setError('');
    setLink(url.toString());
    setCopied(false);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.getElementById('share-link');
      if (input) {
        input.focus();
        input.select();
        try {
          document.execCommand('copy');
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        } catch {
          setError('Could not copy automatically — select the link and copy it.');
        }
      }
    }
  }

  const waHref = link
    ? `https://wa.me/?text=${encodeURIComponent(copy.creator.whatsappText + link)}`
    : '#';

  return (
    <form className="creator-form" onSubmit={handleCreate} noValidate>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name-a">{copy.creator.nameALabel}</label>
          <input
            id="name-a"
            name="name-a"
            type="text"
            value={nameA}
            onChange={(e) => setNameA(e.target.value)}
            maxLength={MAX_NAME}
            placeholder="Aarav"
            autoComplete="off"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="name-b">{copy.creator.nameBLabel}</label>
          <input
            id="name-b"
            name="name-b"
            type="text"
            value={nameB}
            onChange={(e) => setNameB(e.target.value)}
            maxLength={MAX_NAME}
            placeholder="Meera"
            autoComplete="off"
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="anniversary-date">{copy.creator.dateLabel}</label>
        {manual ? (
          <div className="manual-years">
            <input
              id="anniversary-date"
              name="anniversary-date"
              type="number"
              inputMode="numeric"
              min="0"
              max="99"
              value={yearsInput}
              onChange={(e) => setYearsInput(e.target.value)}
              placeholder="7"
              aria-describedby="years-hint"
            />
            <span id="years-hint" className="field-hint">
              years together
            </span>
          </div>
        ) : (
          <input
            id="anniversary-date"
            name="anniversary-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={todayISO()}
            aria-describedby="date-hint"
          />
        )}
        <span id="date-hint" className="field-hint">
          {manual
            ? 'Years are entered by hand.'
            : autoYears !== null
              ? `${autoYears} ${autoYears === 1 ? 'year' : 'years'} together`
              : 'The date sets the years together and the milestone years.'}
        </span>
        <label className="check">
          <input type="checkbox" checked={manual} onChange={(e) => setManual(e.target.checked)} />
          <span>{copy.creator.manualToggle}</span>
        </label>
      </div>

      <div className="field">
        <label htmlFor="message">{copy.creator.messageLabel}</label>
        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={MAX_MESSAGE}
          rows={6}
          placeholder={'My Meera,\n\nSome people are met — and some are recognised.'}
          required
        />
        <span className="field-hint">
          {copy.creator.messageHint} · {message.length}/{MAX_MESSAGE}
        </span>
      </div>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button className="btn btn-gold btn-block" type="submit">
        {copy.creator.submit}
      </button>

      {link ? (
        <div className="created" role="status" aria-live="polite">
          <p className="created-title">{copy.creator.createdTitle}</p>
          <div className="link-row">
            <input
              id="share-link"
              type="text"
              readOnly
              value={link}
              aria-label="Your anniversary link"
              onFocus={(e) => e.target.select()}
            />
            <button className="btn btn-gold" type="button" onClick={copyLink}>
              {copied ? copy.creator.copied : copy.creator.copy}
            </button>
          </div>
          <div className="created-actions">
            <a className="btn btn-whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
              {copy.creator.whatsapp}
            </a>
            <a className="btn btn-ghost" href={link} target="_blank" rel="noopener noreferrer">
              {copy.creator.open}
            </a>
            <button
              className="link-btn"
              type="button"
              onClick={() => {
                setLink('');
                setCopied(false);
              }}
            >
              {copy.creator.another}
            </button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
