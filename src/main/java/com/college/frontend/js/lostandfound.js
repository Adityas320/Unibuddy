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