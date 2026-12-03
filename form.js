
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

//Show / Hide password
const toggleButtons = document.querySelectorAll(".toggle-pass");

toggleButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const inputId = btn.getAttribute("data-target");
    const passInput = document.getElementById(inputId);

    if (!passInput) return;

    if (passInput.type === "password") {
      passInput.type = "text";
      btn.textContent = "Hide";
    } else {
      passInput.type = "password";
      btn.textContent = "Show";
    }
  });
});

// Sign In form
const signinForm = document.getElementById("signin-form");

if (signinForm) {
  const signinName = document.getElementById("signin-name");
  const signinEmail = document.getElementById("signin-email");
  const signinPassword = document.getElementById("signin-password");
  const signinConfirm = document.getElementById("signin-confirm");
  const signinMessage = document.getElementById("signin-message");

  signinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = signinName.value.trim();
    const emailValue = signinEmail.value.trim();
    const passwordValue = signinPassword.value.trim();
    const confirmValue = signinConfirm.value.trim();

    if (nameValue === "" || emailValue === "" || passwordValue === "" || confirmValue === "") {
      signinMessage.textContent = "Please fill in all fields.";
      return;
    }

    if (!emailValue.includes("@") || !emailValue.includes(".")) {
      signinMessage.textContent = "Please enter a valid email address.";
      return;
    }

    if (passwordValue.length < 6) {
      signinMessage.textContent = "Password must be at least 6 characters.";
      return;
    }

    if (passwordValue !== confirmValue) {
      signinMessage.textContent = "Passwords do not match.";
      return;
    }

    //ruan te dhenat
    const userAccount = {
      name: nameValue,
      email: emailValue,
      password: passwordValue
    };
    localStorage.setItem("veruneAccount", JSON.stringify(userAccount));

    signinMessage.textContent = "Account created! Redirecting to Log In...";
    signinForm.reset();

    setTimeout(function () {
      window.location.href = "log-in.html";
    }, 1000);
  });

  [signinName, signinEmail, signinPassword, signinConfirm].forEach(function (input) {
    if (input) {
      input.addEventListener("input", function () {
        signinMessage.textContent = "";
      });
    }
  });
}