document.getElementById("printBtn").addEventListener("click", function () {
  const id = document.getElementById("studentIdInput").value.trim();
  const resultArea = document.getElementById("resultArea");

  if (!id) {
    alert("Please enter a Student ID.");
    return;
  }

  const student = findStudentById(id);

  if (!student) {
    resultArea.innerHTML = "<p style='color: #274b73;'>No student found with that ID.</p>";
    return;
  }

  resultArea.innerHTML = `
    <table>
      <tr><th>Field</th><th>Value</th></tr>
      <tr><td>ID</td><td>${student.id}</td></tr>
      <tr><td>Name</td><td>${student.name}</td></tr>
      <tr><td>Subject 1</td><td>${student.marks[0]}</td></tr>
      <tr><td>Subject 2</td><td>${student.marks[1]}</td></tr>
      <tr><td>Subject 3</td><td>${student.marks[2]}</td></tr>
      <tr><td>Subject 4</td><td>${student.marks[3]}</td></tr>
      <tr><td>Subject 5</td><td>${student.marks[4]}</td></tr>
      <tr><td>Percentage</td><td>${student.percentage}%</td></tr>
      <tr><td>Grade</td><td>${student.grade}</td></tr>
      <tr><td>GPA</td><td>${student.gpa}</td></tr>
    </table>
  `;
});
