import { useSearchParams, Link } from 'react-router-dom';

const students = [
  { id: 1, name: 'Alice', course: 'math' },
  { id: 2, name: 'Bob', course: 'science' },
  { id: 3, name: 'Charlie', course: 'math' },
];

const Students = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const course = searchParams.get('course');

  const filtered = course
    ? students.filter((s) => s.course === course)
    : students;

  return (
    <div>
      <h3>Students</h3>
      <button onClick={() => setSearchParams({ course: 'math' })}>Math</button>
      <button onClick={() => setSearchParams({ course: 'science' })}>Science</button>
      <button onClick={() => setSearchParams({})}>All</button>
      <ul>
        {filtered.map((student) => (
          <li key={student.id}>
            <Link to={`${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Students;