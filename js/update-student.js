let currentId = null;

document.getElementById("loadBtn").addEventListener("click", function () {
  const id = document.getElementById("searchIdInput").value.trim();
  const messageArea = document.getElementById("messageArea");
  const editForm = document.getElementById("editForm");

  const student = findStudentById(id);

  if (!student) {
    messageArea.innerHTML = "<p style='color:red;'>No student found with that ID.</p>";
    editForm.style.display = "none";
    return;
  }

  currentId = student.id;
  document.getElementById("nameInput").value = student.name;
  document.getElementById("mark1").value = student.marks[0];
  document.getElementById("mark2").value = student.marks[1];
  document.getElementById("mark3").value = student.marks[2];
  document.getElementById("mark4").value = student.marks[3];
  document.getElementById("mark5").value = student.marks[4];

  editForm.style.display = "block";
  messageArea.innerHTML = "";
});

document.getElementById("saveBtn").addEventListener("click", function () {
  const messageArea = document.getElementById("messageArea");

  const name = document.getElementById("nameInput").value.trim();
  const marks = [
    document.getElementById("mark1").value,
    document.getElementById("mark2").value,
    document.getElementById("mark3").value,
    document.getElementById("mark4").value,
    document.getElementById("mark5").value
  ];

  if (!name || marks.some(m => m === "")) {
    messageArea.innerHTML = "<p style='color:red;'>Please fill in all fields.</p>";
    return;
  }

  const numericMarks = marks.map(Number);
  const result = calculateResult(numericMarks);

  const updatedStudent = {
    id: currentId,
    name: name,
    marks: numericMarks,
    percentage: result.percentage,
    grade: result.grade,
    gpa: result.gpa
  };

  updateStudent(currentId, updatedStudent);
  messageArea.innerHTML = "<p style='color:green;'>Student updated successfully.</p>";
});
