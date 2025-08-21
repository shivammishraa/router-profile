import { useParams } from 'react-router-dom';

const students = [
  { id: '1', name: 'Shivam', course: 'math' },
  { id: '2', name: 'Arjun', course: 'science' },
  { id: '3', name: 'Bittu', course: 'math' },
   { id: '4', name: 'Sidharth', course: 'science' },
    { id: '5', name: 'Sujal', course: 'math' }
];

const StudentDetails = () => {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) return <div>Student not found</div>;

  return (
    <div>
      <h3>{student.name}</h3>
      <p>Course: {student.course}</p>
    </div>
  );
};

export default StudentDetails;