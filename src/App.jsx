import { useMemo } from 'react';
import Landing from './components/Landing.jsx';
import Journey from './components/Journey.jsx';
import { decodePayload } from './lib/codec.js';

/* Routing is deliberately tiny:
   - no `e` parameter  → the landing page (sample preview + creator flow)
   - valid `e` param   → the receiver journey, built from the link's data
   - broken `e` param  → the landing page, with a short notice */
export default function App() {
  const state = useMemo(() => {
    const raw = new URLSearchParams(window.location.search).get('e');
    if (!raw) return { view: 'landing', notice: '' };
    const payload = decodePayload(raw);
    if (!payload) {
      return { view: 'landing', notice: 'That link looks incomplete — here is the sample experience instead.' };
    }
    return { view: 'journey', payload };
  }, []);

  if (state.view === 'journey') return <Journey payload={state.payload} />;
  return <Landing notice={state.notice} />;
}
