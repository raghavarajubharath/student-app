import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

function StudentDetails() {
  const { id } = useParams();

  const { data: student, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) return <Loading label="Loading student details..." />;
  if (error) return <ErrorMessage message="Unable to fetch student data." />;
  if (!student || !student.id) {
    return (
      <div className="state-panel state-empty">
        <p>No student found for ID "{id}".</p>
      </div>
    );
  }

  return (
    <section className="page details-page">
      <Link to="/students" className="back-link">
        ← Back to roster
      </Link>

      <div className="details-card">
        <div className="details-card-header">
          <div className="details-avatar" aria-hidden="true">
            {student.name
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <div className="page-eyebrow">Student ID #{student.id}</div>
            <h1 className="page-title">{student.name}</h1>
            <p className="details-username">@{student.username}</p>
          </div>
        </div>

        <div className="details-grid">
          <div className="details-block">
            <h2>Contact</h2>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>{student.email}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{student.phone}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>{student.website}</dd>
              </div>
            </dl>
          </div>

          <div className="details-block">
            <h2>Address</h2>
            <dl>
              <div>
                <dt>Street</dt>
                <dd>
                  {student.address?.suite} {student.address?.street}
                </dd>
              </div>
              <div>
                <dt>City</dt>
                <dd>{student.address?.city}</dd>
              </div>
              <div>
                <dt>Zip Code</dt>
                <dd>{student.address?.zipcode}</dd>
              </div>
            </dl>
          </div>

          <div className="details-block">
            <h2>Company</h2>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{student.company?.name}</dd>
              </div>
              <div>
                <dt>Catchphrase</dt>
                <dd>{student.company?.catchPhrase}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
