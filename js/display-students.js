const students = getStudents();
const tableArea = document.getElementById("tableArea");

if (students.length === 0) {
  tableArea.innerHTML = "<p>No students found. Add some from the Add Student page.</p>";
} else {
  let rows = "";
  students.forEach(function (s) {
    rows += `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.percentage}%</td>
        <td>${s.grade}</td>
        <td>${s.gpa}</td>

      </tr>
    `;
  });

  tableArea.innerHTML = `
    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Percentage</th>
        <th>Grade</th>
        <th>GPA</th>
      </tr>
      ${rows}
    </table>
  `;
}
