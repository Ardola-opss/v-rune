
//Log In form
const loginForm = document.getElementById("login-form");

if (loginForm) {
  const loginEmail = document.getElementById("login-email");
  const loginPassword = document.getElementById("login-password");
  const rememberMe = document.getElementById("remember-me");
  const loginMessage = document.getElementById("login-message");

  const savedEmail = localStorage.getItem("veruneUserEmail");
  if (savedEmail) {
    loginEmail.value = savedEmail;
    if (rememberMe) {
      rememberMe.checked = true;
    }
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailValue = loginEmail.value.trim();
    const passwordValue = loginPassword.value.trim();

    if (emailValue === "" || passwordValue === "") {
      loginMessage.textContent = "Please fill in both email and password.";
      return;
    }

    if (!emailValue.includes("@") || !emailValue.includes(".")) {
      loginMessage.textContent = "Please enter a valid email address.";
      return;
    }

    // Merr llogarin e ruajtur
    const savedAccountData = localStorage.getItem("veruneAccount");

    if (!savedAccountData) {
      loginMessage.textContent = "No account found. Please create an account first.";
      return;
    }

    const savedAccount = JSON.parse(savedAccountData);

    if (emailValue !== savedAccount.email || passwordValue !== savedAccount.password) {
      loginMessage.textContent = "Incorrect email or password.";
      return;
    }

    if (rememberMe && rememberMe.checked) {
      localStorage.setItem("veruneUserEmail", emailValue);
    } else {
      localStorage.removeItem("veruneUserEmail");
    }

    loginMessage.textContent = "Logged in successfully!";

    // dergon te home
    setTimeout(function () {
      window.location.href = "home.html";
    }, 800);
  });

  loginEmail.addEventListener("input", function () {
    loginMessage.textContent = "";
  });

  loginPassword.addEventListener("input", function () {
    loginMessage.textContent = "";
  });
}