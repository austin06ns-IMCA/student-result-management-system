document.getElementById("removeBtn").addEventListener("click", function () {
  const id = document.getElementById("removeIdInput").value.trim();
  const messageArea = document.getElementById("messageArea");

  if (!id) {
    messageArea.innerHTML = "<p style='color:red;'>Please enter a Student ID.</p>";
    return;
  }

  const student = findStudentById(id);
  if (!student) {
    messageArea.innerHTML = "<p style='color:red;'>No student found with that ID.</p>";
    return;
  }

  removeStudent(id);
  messageArea.innerHTML = `<p style='color:green;'>Student "${student.name}" (ID: ${id}) removed successfully.</p>`;
  document.getElementById("removeIdInput").value = "";
});
