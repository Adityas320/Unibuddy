function login() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("Email:", email);
  console.log("Password:", password);

  if (!email || !password) {
    document.getElementById("error").innerText = "Email and password required";
    return;
  }

  fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  })
  .then(res => {
    console.log("Status:", res.status); // 🔥 DEBUG
    if (!res.ok) {
      throw new Error("Invalid credentials");
    }
    return res.text();
  })
  .then(token => {
    console.log("Token received:", token); // 🔥 DEBUG

    localStorage.setItem("token", token);
    localStorage.setItem("email", email);

    const payload = JSON.parse(atob(token.split('.')[1]));
    const role = payload.role || payload.authorities?.[0];

    localStorage.setItem("role", role);

window.location.replace(
  role === "ADMIN"
  ? "admin.html"
  : "dashboard.html"
);
  })
  .catch(err => {
    console.error(err);
    document.getElementById("error").innerText = err.message;
  });
}
function register() {

  const name =
    document.getElementById("name").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const password =
    document.getElementById("password").value.trim();

  const confirmPassword =
    document.getElementById("confirmPassword").value.trim();

  // =========================
  // EMPTY FIELD VALIDATION
  // =========================

  if (!name || !email || !password || !confirmPassword) {
    alert("Fill all fields");
    return;
  }

  // =========================
  // NAME VALIDATION
  // =========================

  const namePattern = /^[A-Za-z ]+$/;

  if (!namePattern.test(name)) {
    alert("Name should contain only letters");
    return;
  }

  // =========================
  // EMAIL VALIDATION
  // =========================

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("Enter valid email");
    return;
  }

  // =========================
  // PASSWORD VALIDATION
  // =========================

  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!passwordPattern.test(password)) {

    alert(
      "Password must contain:\n" +
      "- 8 characters\n" +
      "- uppercase letter\n" +
      "- lowercase letter\n" +
      "- number\n" +
      "- special character"
    );

    return;
  }

  // =========================
  // CONFIRM PASSWORD
  // =========================

  if (password !== confirmPassword) {
    alert("Passwords do not match ❌");
    return;
  }

  // =========================
  // API CALL
  // =========================

  fetch("http://localhost:8080/auth/register", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name,
      email,
      password
    })

  })

  .then(async res => {

    const data = await res.text();

    if (!res.ok) {
      throw new Error(data);
    }

    return data;
  })

  .then(data => {

    alert("Registered successfully ✅");

    window.location.href = "login.html";

  })

  .catch(err => {

    console.error(err);

    alert(err.message);

  });
}
function goToForgotPassword() {
  window.location.href = "forgot.html";
}
// Optional: auto redirect if already logged in
window.onload = function () {

  const token = localStorage.getItem("token");

  if (!token) return;

  try {

    const payload =
      JSON.parse(atob(token.split('.')[1]));

    const currentTime =
      Date.now() / 1000;

    // Token expired
    if (payload.exp < currentTime) {

      localStorage.clear();

      return;
    }

    // Get role
    const role =
      payload.role?.replace("ROLE_", "") ||
      payload.authorities?.[0]?.replace("ROLE_", "") ||
      "USER";

    // Redirect properly
    if (
      window.location.pathname.includes("login.html")
    ) {

      window.location.replace(
        role === "ADMIN"
        ? "admin.html"
        : "dashboard.html"
      );
    }

  } catch (e) {

    localStorage.clear();
  }
};
const btn = document.querySelector('.login-btn');

btn?.addEventListener('mousedown', () => {
  btn.style.transform = "scale(0.95)";
});

btn?.addEventListener('mouseup', () => {
  btn.style.transform = "scale(1)";
});
// Handle form submit properly
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault(); // 🚨 prevents page reload

  login();
});
function goToSignup() {

    window.location.href =
        "register.html";
}

function goToLandingPage() {

    window.location.href =
        "index.html";
}