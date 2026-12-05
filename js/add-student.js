document.getElementById("addBtn").addEventListener("click", function () {
  const id = document.getElementById("idInput").value.trim();
  const name = document.getElementById("nameInput").value.trim();
  const marks = [
    document.getElementById("mark1").value,
    document.getElementById("mark2").value,
    document.getElementById("mark3").value,
    document.getElementById("mark4").value,
    document.getElementById("mark5").value
  ];

  const messageArea = document.getElementById("messageArea");

  if (!id || !name || marks.some(m => m === "")) {
    messageArea.innerHTML = "<p style='color:red;'>Please fill in all fields.</p>";
    return;
  }

  if (findStudentById(id)) {
    messageArea.innerHTML = "<p style='color:red;'>A student with this ID already exists.</p>";
    return;
  }

  const numericMarks = marks.map(Number);
  const result = calculateResult(numericMarks);

  const newStudent = {
    id: id,
    name: name,
    marks: numericMarks,
    percentage: result.percentage,
    grade: result.grade,
    gpa: result.gpa
  };

  addStudent(newStudent);

  messageArea.innerHTML = "<p style='color:green;'>Student added successfully.</p>";

  // Clear the form
  document.getElementById("idInput").value = "";
  document.getElementById("nameInput").value = "";
  document.getElementById("mark1").value = "";
  document.getElementById("mark2").value = "";
  document.getElementById("mark3").value = "";
  document.getElementById("mark4").value = "";
  document.getElementById("mark5").value = "";
});
