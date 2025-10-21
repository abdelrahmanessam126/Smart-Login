var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var passwordInput = document.getElementById("passwordInput");
var signupButton = document.getElementById("signupButton");

var userList = JSON.parse(localStorage.getItem("users")) || [];

var regex = {
  name: /^[A-Z][a-z]{2,}$/, // starts with capital letter, then 2+ lowercase
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // standard email format
};

function regexOfInputs(regex, input) {
  if (regex.test(input.value.trim())) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
}

signupButton.addEventListener("click", function () {
  if (
    regexOfInputs(regex.name, nameInput) &&
    regexOfInputs(regex.email, emailInput)
  ) {
    const user = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      password: passwordInput.value.trim(),
    };

    var existingUser = userList.find((u) => u.email === user.email);
    if (existingUser) {
      Swal.fire("This email is already registered!");
      return;
    }

    userList.push(user);
    localStorage.setItem("users", JSON.stringify(userList));
    Swal.fire({
      title: "Sign Up Successful!",
      text: "",
      icon: "success",
    });
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    nameInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");

    setTimeout(() => {
      window.location.href = "index.html"; // ← هنا حط اسم الصفحة الجديدة
    }, 1000);
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter valid data before signing up.",
    });
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
    nameInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");
  }
});
