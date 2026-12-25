import { useMemo } from 'react';
import CreatorForm from './CreatorForm.jsx';
import { brand, copy, samplePayload } from '../data/sampleData.js';
import { encodePayload } from '../lib/codec.js';

function buildLink(payload) {
  const url = new URL(window.location.href);
  url.search = `?e=${encodePayload(payload)}`;
  url.hash = '';
  return url.toString();
}

export default function Landing({ notice }) {
  const sampleLink = useMemo(() => buildLink(samplePayload), []);

  return (
    <div className="landing">
      <header className="landing-nav">
        <a className="brand" href="./" aria-label="AquiraCraft home">
          <span className="brand-emblem" aria-hidden="true" />
          <span className="brand-word">
            Aquira<em>Craft</em>
          </span>
        </a>
        <a className="nav-cta" href="#create">
          Create our link
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-inner">
            <p className="eyebrow">{copy.landing.eyebrow}</p>
            <h1 className="hero-title">
              {copy.landing.titleLine1}
              <br />
              <em>{copy.landing.titleLine2}</em>
            </h1>
            <p className="hero-sub">{copy.landing.sub}</p>
            <div className="hero-cta">
              <a className="btn btn-gold" href={sampleLink}>
                {copy.landing.ctaSample}
              </a>
              <a className="btn btn-ghost" href="#create">
                {copy.landing.ctaCreate}
              </a>
            </div>
            <p className="hero-note">{copy.landing.note}</p>
          </div>
          <div className="hero-ornament" aria-hidden="true">
            <span className="ornament-line" />
            <span className="ornament-diamond" />
            <span className="ornament-line" />
          </div>
        </section>

        <section className="creator" id="create">
          <div className="creator-wrap">
            <header className="creator-head">
              <p className="eyebrow">AquiraCraft · Creator</p>
              <h2 className="creator-title">{copy.creator.title}</h2>
              <p className="creator-sub">{copy.creator.sub}</p>
            </header>
            {notice ? (
              <p className="notice" role="status">
                {notice}
              </p>
            ) : null}
            <CreatorForm />
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="footer-inner">
          <p className="footer-brand">
            {copy.stages.craftedBy} ·{' '}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
          <p className="build-stamp">
            {brand.version} · built {brand.built}
          </p>
        </div>
      </footer>
    </div>
  );
}
