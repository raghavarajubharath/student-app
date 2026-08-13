import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import StudentCard from '../components/StudentCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function Students() {
  const [searchParams, setSearchParams] = useSearchParams();
  const nameQuery = searchParams.get('name') || '';
  const { data: students, loading, error } = useFetch(API_URL);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    if (value) {
      setSearchParams({ name: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredStudents = (students || []).filter((student) =>
    student.name.toLowerCase().includes(nameQuery.toLowerCase())
  );

  return (
    <section className="page students-page">
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Roster</div>
          <h1 className="page-title">Students</h1>
        </div>

        <label className="search-field">
          <span className="search-field-label">Search Student</span>
          <input
            type="search"
            placeholder="e.g. Kumar"
            value={nameQuery}
            onChange={handleSearchChange}
            aria-label="Search students by name"
          />
        </label>
      </div>

      {nameQuery && (
        <p className="search-hint">
          Showing results for <strong>"{nameQuery}"</strong> — URL:{' '}
          <code>/students?name={nameQuery}</code>
        </p>
      )}

      {loading && <Loading label="Loading students..." />}

      {!loading && error && <ErrorMessage message="Unable to fetch student data." />}

      {!loading && !error && filteredStudents.length === 0 && (
        <div className="state-panel state-empty">
          <p>No students found.</p>
        </div>
      )}

      {!loading && !error && filteredStudents.length > 0 && (
        <div className="student-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Students;
