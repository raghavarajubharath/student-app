import { Link } from 'react-router-dom';

function StudentCard({ student }) {
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <article className="student-card">
      <div className="student-card-tab">{String(student.id).padStart(2, '0')}</div>
      <div className="student-card-avatar" aria-hidden="true">
        {initials}
      </div>
      <h3 className="student-card-name">{student.name}</h3>
      <dl className="student-card-meta">
        <div>
          <dt>Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{student.phone}</dd>
        </div>
        <div>
          <dt>City</dt>
          <dd>{student.address?.city}</dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{student.company?.name}</dd>
        </div>
      </dl>
      <Link to={`/students/${student.id}`} className="btn btn-outline">
        View Details
      </Link>
    </article>
  );
}

export default StudentCard;
