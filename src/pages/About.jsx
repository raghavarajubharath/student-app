function About() {
  return (
    <section className="page about-page">
      <div className="page-eyebrow">About</div>
      <h1 className="page-title">How the roster works</h1>
      <p className="about-lede">
        Roster is a small Student Management Application built to demonstrate
        client-side routing, live API data, and URL-driven search in React.
      </p>

      <div className="about-grid">
        <div className="about-block">
          <span className="about-index">01</span>
          <h2>Routing</h2>
          <p>
            React Router DOM handles every page — static routes like Home and
            About, a dynamic route for each student's detail page, and a
            catch-all wildcard route for anything that doesn't match.
          </p>
        </div>
        <div className="about-block">
          <span className="about-index">02</span>
          <h2>Data fetching</h2>
          <p>
            Student records come from a public REST API via the Fetch API. A
            reusable custom hook, <code>useFetch</code>, owns the request,
            loading state, and error state so pages stay simple.
          </p>
        </div>
        <div className="about-block">
          <span className="about-index">03</span>
          <h2>Search in the URL</h2>
          <p>
            The search box reads and writes a <code>name</code> query
            parameter with <code>useSearchParams()</code>, so a search stays
            intact on refresh and can be shared as a link.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
