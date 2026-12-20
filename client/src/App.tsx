import { useEffect, useState } from 'react';

type Health = { status: string; database: string; timestamp: string };

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api/v1';

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState('');
  const [area, setArea] = useState('Alpha 2, Greater Noida');

  useEffect(() => {
    fetch(`${API_URL}/health/database`)
      .then(async (response) => {
        if (!response.ok) throw new Error('Backend health check failed');
        return response.json() as Promise<Health>;
      })
      .then(setHealth)
      .catch(() => setError('Backend not connected yet. Start the server and refresh this page.'));
  }, []);

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">R</span> RideTogether</a>
        <span className="beta-pill">EARLY BETA</span>
      </nav>

      <section className="hero" id="home">
        <p className="eyebrow">CONNECT FIRST. TRAVEL TOGETHER.</p>
        <h1>Good journeys<br /><span>start with people.</span></h1>
        <p className="hero-copy">Find people nearby who are heading in the same direction. Connect, plan together and arrange a shared ride.</p>

        <div className="search-card">
          <label htmlFor="area">Your starting area</label>
          <input id="area" value={area} onChange={(event) => setArea(event.target.value)} />
          <button type="button" onClick={() => alert(`Discovery for ${area} will be available in the next milestone.`)}>Explore commuters <span aria-hidden="true">→</span></button>
          <small>Discovery is opt-in. Your precise location is not shown publicly.</small>
        </div>
      </section>

      <section className="features" aria-label="How it works">
        <article><span className="feature-icon">01</span><h2>Discover</h2><p>Find nearby people and published travel intentions.</p></article>
        <article><span className="feature-icon">02</span><h2>Connect</h2><p>Talk with commuters whose plans match yours.</p></article>
        <article><span className="feature-icon">03</span><h2>Travel together</h2><p>Make a group plan and coordinate a shared booking.</p></article>
      </section>

      <footer className="status-footer">
        <span className={`status-dot ${health ? 'online' : ''}`} />
        {health ? `API: ${health.status} · Database: ${health.database}` : error || 'Checking backend connection…'}
      </footer>
    </main>
  );
}
