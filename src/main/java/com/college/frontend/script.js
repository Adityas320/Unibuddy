//first interface functions
//transfers on different html on clicking buttons
function goToLogin() {
  window.location.href = "login.html";
}
function goToRegister() {
  window.location.href = "register.html";
}

//login page function 
//this calls backend api login uses method post
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
console.log("Email:", email);
console.log("Password:", password);
  // ✅ Step 1: Input validation
  if (!email || !password) {
    document.getElementById("error").innerText = "Email and password required";
    return;
  }

  fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => {
    // ✅ Step 2: Check if response is success
    if (!res.ok) {
      throw new Error("Invalid credentials");
    }
    return res.text();
  })
  .then(token => {
  localStorage.setItem("token", token);
  localStorage.setItem("email", email);
  // 🔥 Decode JWT to get role
  const payload = JSON.parse(atob(token.split('.')[1]));
  const role = payload.role || payload.authorities?.[0];

  localStorage.setItem("role", role);

  if (role === "ADMIN") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
})
  .catch(err => {
    console.error(err);
    document.getElementById("error").innerText = err.message;
  });
}
function register() {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // 🔥 validation
  if (!name || !email || !password) {
    alert("Fill all fields");
    return;
  }

  fetch("http://localhost:8080/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password
    })
  })
  .then(res => res.text())
  .then(data => {
    alert("Registered successfully ✅");
    window.location.href = "login.html";
  })
  .catch(err => console.error(err));
}
function goToRegister() {
  window.location.href = "register.html";
}
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

function goToLostFound() {
  window.location.href = "lostfound.html";
}

function goToProfile() {
  window.location.href= "profile.html";
}
function goBack() {
  window.location.href = "dashboard.html";
}
async function addLost() {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("name", document.getElementById("lostName").value);
    formData.append("description", document.getElementById("lostDesc").value);
    formData.append("location", document.getElementById("lostLocation").value);
    formData.append("category", "General");
    formData.append("file", document.getElementById("lostFile").files[0]);

    await fetch("http://localhost:8080/lost-items", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token
        },
        body: formData
    });

    alert("Lost item added!");
}
async function addFound() {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("name", document.getElementById("foundName").value);
    formData.append("description", document.getElementById("foundDesc").value);
    formData.append("location", document.getElementById("foundLocation").value);
    formData.append("category", "General");
    formData.append("file", document.getElementById("foundFile").files[0]);

    await fetch("http://localhost:8080/found-items", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token
        },
        body: formData
    });

    alert("Found item added!");
}
function loadMatches() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/matches", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.text())
  .then(data => {
    const container = document.getElementById("matches");
    container.innerHTML = "";

    data.forEach(m => {
      container.innerHTML += `
        <div style="border:1px solid #ccc; margin:10px; padding:10px;">
          <b>Item:</b> ${m.item} <br>
          <b>Lost User:</b> ${m.lostUser} <br>
          <b>Found User:</b> ${m.foundUser} <br>
          <b>Status:</b> ${m.status} <br><br>

          ${
            m.status === "PENDING"
              ? `
                <button onclick="updateMatch(${m.id}, 'accept')">✅ Accept</button>
                <button onclick="updateMatch(${m.id}, 'reject')">❌ Reject</button>
              `
              : `<b>✔ ${m.status}</b>`
          }
        </div>
      `;
    });
  });
}
function updateMatch(id, action) {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:8080/matches/${id}?action=${action}`, {
    method: "PUT",
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.text())
  .then(data => {
    alert("Updated: " + data.status);
    loadMatches(); // 🔄 refresh
  });
}
function loadNotifications() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/notifications", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.text())
  .then(data => {

    const container = document.getElementById("notifications");
    container.innerHTML = "";

    data.forEach(n => {
      container.innerHTML += `
        <div style="border:1px solid #ccc; padding:10px; margin:10px;">
          <b>${n.message}</b><br>
          Status: ${n.status}
        </div>
      `;
    });

  });
}
function goToNotifications() {
  window.location.href = "notifications.html";
}
function loadProfile() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/users/me", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("name").innerText = data.name;
    document.getElementById("email").innerText = data.email;
  });
}

//admin functions
function loadUsers() {
  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/admin/users", {
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(res => res.json())
  .then(users => {

    console.log("USERS:", users); // 🔥 debug

    const table = document.getElementById("usersTable");
    table.innerHTML = "";

    const userList = users.content || users; // ✅ FIX

    userList.forEach(user => {
      table.innerHTML += `
        <tr>
          <td>${user.id}</td>
          <td contenteditable="true">${user.name}</td>
          <td contenteditable="true">${user.email}</td>
          <td>
  <select>
    <option value="USER" ${user.role === "USER" ? "selected" : ""}>USER</option>
    <option value="ADMIN" ${user.role === "ADMIN" ? "selected" : ""}>ADMIN</option>
  </select>
</td>
          <td>
            <button onclick="updateUser(${user.id}, this)">Update</button>
            <button onclick="deleteUser(${user.id})">Delete</button>
          </td>
        </tr>
      `;
    });

  })
  .catch(err => console.error(err));
}
function updateUser(id, btn) {
  const row = btn.parentElement.parentElement;

  const name = row.children[1].innerText.trim();
  const email = row.children[2].innerText.trim();
  const role = row.children[3].querySelector("select").value;

  const token = localStorage.getItem("token");

  const payload = { name, email, role };
  console.log("Sending:", payload);

  fetch(`http://localhost:8080/admin/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify(payload)
  })
  .then(res => {
    if (!res.ok) throw new Error("Update failed");
    return res.json();
  })
  .then(() => {
    alert("User updated ✅");
  })
  .catch(err => {
    console.error(err);
    alert("Error updating user ❌");
  });
}
function deleteUser(id) {
  const token = localStorage.getItem("token");

  if (!confirm("Delete this user?")) return;

  fetch(`http://localhost:8080/admin/users/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token
    }
  })
  .then(() => {
    alert("User deleted ❌");
    loadUsers();
  });
}
function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.style.display = "none");

    document.getElementById(sectionId).style.display = "block";

    // Load data when opened
    if (sectionId === "reunited") loadReunitedItems();
    if (sectionId === "viewLost") loadLostItems();
    if (sectionId === "viewFound") loadFoundItems();
    if (sectionId === "matched") loadRequests();
}
async function loadFoundItems() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/found-items", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const container = document.getElementById("foundItemsContainer");
    container.innerHTML = "";

    data.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    const currentUser = localStorage.getItem("email");

    let buttonHTML = "";

    if (item.userEmail === currentUser) {
        buttonHTML = `<div class="owner-label">Your Item</div>`;
    } else {
        buttonHTML = `
            <button onclick="openRequestPopup(${item.id})">
                This is mine
            </button>
        `;
    }

    card.innerHTML = `
        <img src="http://localhost:8080${item.imageUrl}" />
        <div class="card-body">
            <div class="card-title">${item.name}</div>
            <div class="card-location">${item.location}</div>
            ${buttonHTML}
        </div>
    `;

    container.appendChild(card);
});
}
let selectedLostId = null;
let selectedFoundId = null;

function openRequestPopup(foundId) {
    selectedFoundId = foundId;
    selectedLostId = null; // ✅ important
    window.requestType = "LOST_TO_FOUND";
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
async function sendRequest() {
    const token = localStorage.getItem("token");

    const name = document.getElementById("reqName").value;
    const contact = document.getElementById("reqContact").value;

    await fetch("http://localhost:8080/requests", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            lostItemId: selectedLostId,
            foundItemId: selectedFoundId,
            name: name,
            contact: contact,
            type: window.requestType
        })
    });

    alert("Request sent!");

    // reset
    selectedLostId = null;
    selectedFoundId = null;

    closePopup();
}
async function loadLostItems() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/lost-items", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const container = document.getElementById("lostItemsContainer");
    container.innerHTML = "";

data.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    const currentUser = localStorage.getItem("email");

    let buttonHTML = "";

    if (item.userEmail === currentUser) {
        buttonHTML = `<div class="owner-label">Your Item</div>`;
    } else {
        buttonHTML = `
            <button onclick="openLostRequestPopup(${item.id})">
                I found this
            </button>
        `;
    }

    card.innerHTML = `
        <img src="http://localhost:8080${item.imageUrl}" />
        <div class="card-body">
            <div class="card-title">${item.name}</div>
            <div class="card-location">${item.location}</div>
            ${buttonHTML}
        </div>
    `;

    container.appendChild(card);
});
}
function openLostRequestPopup(lostId) {
    selectedLostId = lostId;
    selectedFoundId = null; // ✅ important
    window.requestType = "FOUND_TO_LOST";
    document.getElementById("popup").style.display = "flex";
}
async function loadRequests() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/requests", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const container = document.getElementById("matchedContainer");
    container.innerHTML = "";

    data.forEach(req => {

      if (req.status === "ACCEPTED") {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <div class="card-body">
            <div class="card-title">Item Reunited 🎉</div>
            <div>${req.requesterName}</div>
            <div>${req.requesterContact}</div>
            <div style="color:green; font-weight:bold;">Reunited ✅</div>
        </div>
    `;

    container.appendChild(card);

} else {

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
        <div class="card-body">
            <div><b>Name:</b> ${req.requesterName}</div>
            <div><b>Contact:</b> ${req.requesterContact}</div>
            <div><b>Status:</b> ${req.status}</div>

            ${
                req.status === "PENDING"
                ? `
                    <button onclick="respondRequest(${req.id}, 'accept')">Accept</button>
                    <button onclick="respondRequest(${req.id}, 'reject')">Reject</button>
                  `
                : ""
            }
        </div>
    `;

    container.appendChild(div);
}
    });
}
async function respondRequest(id, action) {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:8080/requests/${id}?action=${action}`, {
        method: "PUT",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    alert("Updated!");
    loadRequests();
}
async function loadReunitedItems() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/reunited-items", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const container = document.getElementById("reunitedContainer");
    container.innerHTML = "";

data.forEach(item => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="http://localhost:8080${item.imageUrl}" />
        <div class="card-body">
            <div class="card-title">${item.name}</div>
            <div class="card-location">${item.location}</div>
            <div style="color:green; font-weight:bold;">
                Reunited ✅ (${item.status})
            </div>
        </div>
    `;

    container.appendChild(card);
});
}
function goToForgotPassword() {
  window.location.href = "forgot.html";
}