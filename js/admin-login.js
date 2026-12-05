const ADMIN_PASSWORD = "admin123";
let usid=["edwin","austin","gladis","athul","emmanuel"];

document.getElementById("loginBtn").addEventListener("click", function () {
  const pass = document.getElementById("passwordInput").value;
  const id=document.getElementById("adminidinput").value;

  if ( usid.includes(id) && pass === ADMIN_PASSWORD) {
    window.location.href = "admin-panel.html";
  } else {
    alert("Incorrect Login. Please try again.");
  }
});
