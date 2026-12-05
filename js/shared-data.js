/*
   Student object shape:
   {
     id: string,
     name: string,
     marks: [num, num, num, num, num],  // 5 subjects
     percentage: number,
     grade: string,
     gpa: number
   }
*/

const STORAGE_KEY = "students";

/* Get the full list of students from localStorage.
   Returns an empty array if nothing is stored yet. */
function getStudents() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/* Save the full list of students back to localStorage. */
function saveStudents(studentsArray) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studentsArray));
}

/* Add one new student to the stored list. */
function addStudent(studentObj) {
  const students = getStudents();
  students.push(studentObj);
  saveStudents(students);
}

/* Remove a student by id. */
function removeStudent(id) {
  let students = getStudents();
  students = students.filter(function (s) {
    return s.id !== id;
  });
  saveStudents(students);
}

/* Update an existing student by id.
   updatedObj should be the full new student object. */
function updateStudent(id, updatedObj) {
  const students = getStudents();
  const index = students.findIndex(function (s) {
    return s.id === id;
  });
  if (index !== -1) {
    students[index] = updatedObj;
    saveStudents(students);
    return true;
  }
  return false;
}

/* Find a single student by id. Returns undefined if not found. */
function findStudentById(id) {
  return getStudents().find(function (s) {
    return s.id === id;
  });
}

/* Helper: calculate percentage, grade, and gpa from 5 marks.
   Used by add-student.js and update-student.js so every page
   calculates results the exact same way. */
function calculateResult(marks) {
  const total = marks.reduce(function (sum, m) {
    return sum + Number(m);
  }, 0);
  const percentage = total / marks.length;

  let grade, gpa;
  if (percentage >= 90) {
    grade = "A+"; gpa = 10;
  } else if (percentage >= 80) {
    grade = "A"; gpa = 9;
  } else if (percentage >= 70) {
    grade = "B"; gpa = 8;
  } else if (percentage >= 60) {
    grade = "C"; gpa = 7;
  } else if (percentage >= 50) {
    grade = "D"; gpa = 6;
  } else if (percentage >= 40) {
    grade = "E"; gpa = 5;
  } else {
    grade = "F"; gpa = 0;
  }

  return {
    percentage: Math.round(percentage * 100) / 100,
    grade: grade,
    gpa: gpa,

  };
}
