import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page not-found-page">
      <div className="not-found-code">404</div>
      <h1 className="page-title">This record doesn't exist.</h1>
      <p>
        The page you're looking for isn't in the roster. Check the URL, or
        head back to somewhere that is.
      </p>
      <div className="hero-actions">
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
        <Link to="/students" className="btn btn-ghost">
          Browse Students
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
