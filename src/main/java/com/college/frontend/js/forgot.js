function goToForgotPassword() {
  window.location.href = "forgot.html";
}
function resetPassword() {

  const email = document.getElementById("email").value;
  const newPassword = document.getElementById("newPassword").value;

  if (!email || !newPassword) {
    alert("Fill all fields");
    return;
  }

  fetch(`http://localhost:8080/auth/reset-password?email=${email}&newPassword=${newPassword}`, {
    method: "PUT"
  })
  .then(res => res.text())
  .then(data => {
    alert("Password updated ✅");
    window.location.href = "login.html";
  })
  .catch(err => {
    console.error(err);
    alert("Error ❌");
  });
}