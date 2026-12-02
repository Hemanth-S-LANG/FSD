function StudentCard({ usn, name, branch, cgpa }) {
  return (
    <tr>
      <td>{usn}</td>
      <td>{name}</td>
      <td>{branch}</td>
      <td>{cgpa.toFixed(1)}</td>
    </tr>
  );
}

export default StudentCard;
