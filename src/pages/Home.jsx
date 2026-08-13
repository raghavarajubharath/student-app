import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="hero">
      <div className="hero-eyebrow">Student Management System</div>
      <h1 className="hero-title">
        One roster, <span className="hero-title-accent">every record</span> in reach.
      </h1>
      <p className="hero-copy">
        Look up any student in seconds — search by name, jump straight to a full
        profile, and keep the URL as your source of truth so every search is
        shareable and reloadable.
      </p>
      <div className="hero-actions">
        <Link to="/students" className="btn btn-primary">
          Open the roster
        </Link>
        <Link to="/about" className="btn btn-ghost">
          How it works
        </Link>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <span className="hero-stat-value">Live</span>
          <span className="hero-stat-label">API-backed data</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value">URL</span>
          <span className="hero-stat-label">Search stays in the address bar</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value">Instant</span>
          <span className="hero-stat-label">Dynamic detail pages</span>
        </div>
      </div>
    </section>
  );
}

export default Home;
