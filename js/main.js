var loginEmailInput = document.getElementById("EmailInput");
var loginPasswordInput = document.getElementById("PasswordInput");
var loginButton = document.getElementById("loginButton");

if (loginButton) {
  loginButton.addEventListener("click", function () {
    var users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(
      (user) =>
        user.email === loginEmailInput.value.trim() &&
        user.password === loginPasswordInput.value.trim()
    );

    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      window.location.href = "welcome.html";
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Invalid email or password!",
      });
    }
  });
}

// WELCOME PAGE
if (window.location.pathname.endsWith("welcome.html")) {
  let userData = document.getElementById("welcomemsg");
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (currentUser) {
    let welcomeMsg = document.createElement("h1");
    welcomeMsg.textContent = "Welcome " + currentUser.name;
    userData.appendChild(welcomeMsg);
  } else {
    window.location.href = "index.html";
  }

  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}
