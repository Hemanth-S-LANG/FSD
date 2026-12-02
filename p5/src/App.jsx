import Header from './Header.jsx';
import StudentCard from './StudentCard.jsx';

const students = [
  { usn: '1RN23CS001', name: 'Aditi Sharma', branch: 'CSE', cgpa: 9.1 },
  { usn: '1RN23CS014', name: 'Bharath K', branch: 'CSE', cgpa: 8.7 },
  { usn: '1RN23CS032', name: 'Chaitra M', branch: 'CSE', cgpa: 8.9 },
  { usn: '1RN23CS045', name: 'Dhanush P', branch: 'CSE', cgpa: 7.8 },
];

function App() {
  return (
    <main className="directory">
      <Header title="Student Directory - React Components & Props" />

      <div className="table-wrapper">
        <table>
          <caption className="visually-hidden">Student directory and CGPA</caption>
          <thead>
            <tr>
              <th scope="col">USN</th>
              <th scope="col">Name</th>
              <th scope="col">Branch</th>
              <th scope="col">CGPA</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <StudentCard key={student.usn} {...student} />
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;
