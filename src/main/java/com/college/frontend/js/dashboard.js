

function goToLostFound() {
  window.location.href = "lostfound.html";
}

function goToProfile() {
  window.location.href= "profile.html";
}
function goBack() {
  window.location.href = "dashboard.html";
}
function goToNotifications() {
  window.location.href = "notifications.html";
}
function gotoResourceSharing() {
  window.location.href = "resource.html";
}
function gotoPlacements() {
  window.location.href = "placements.html";
}
function gotoSkillExchange() {
  window.location.href = "skillexchange.html";
}
function gotoCommunity() {
  window.location.href = "community.html";
}
function gotoSkillExchange() {

  window.location.href =
    "skillhub.html";
}
function gotoLocalHelp() {

  window.location.href =
    "localhelp.html";
}
function logout() {

  localStorage.clear();

  window.location.replace(
    "login.html"
  );
}

// =========================
// PAGE SECURITY
// =========================

window.onload = function () {

  const token =
    localStorage.getItem("token");

  if (!token) {

    window.location.replace(
      "login.html"
    );

    return;
  }

  try {

    const payload =
      JSON.parse(atob(token.split('.')[1]));

    const currentTime =
      Date.now() / 1000;

    // TOKEN EXPIRED
    if (payload.exp < currentTime) {

      localStorage.clear();

      window.location.replace(
        "login.html"
      );

      return;
    }

  } catch {

    localStorage.clear();

    window.location.replace(
      "login.html"
    );
  }
};