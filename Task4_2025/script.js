const app = document.getElementById("app");

function navigate(page) {
  if (page === "signup") loadSignup();
  if (page === "success") loadSuccess();
}

function loadSignup() {
  app.innerHTML = `
    <div class="container">
      <h2>Create Account</h2>

      <input type="email" id="email" placeholder="Email">
      <div class="error" id="emailError"></div>

      <input type="password" id="password" placeholder="Password" oninput="checkStrength()">
      <div class="strength" id="strengthBar"></div>
      <div class="error" id="passwordError"></div>

      <input type="password" id="confirm" placeholder="Confirm Password">
      <div class="error" id="confirmError"></div>

      <button class="submit" onclick="validateForm()">Sign Up</button>
    </div>
  `;
}

function loadSuccess() {
  app.innerHTML = `
    <div class="container">
      <h2>🎉 Signup Successful!</h2>
      <p>Your account has been created.</p>
    </div>
  `;
}

function checkStrength() {
  const password = document.getElementById("password").value;
  const bar = document.getElementById("strengthBar");

  bar.className = "strength";

  if (password.length < 6) return;

  if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[@$!%*?&]/.test(password)) {
    bar.classList.add("strong");
  } else if (/[A-Z]/.test(password) || /[0-9]/.test(password)) {
    bar.classList.add("medium");
  } else {
    bar.classList.add("weak");
  }
}

function validateForm() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  let valid = true;

  document.getElementById("emailError").innerText = "";
  document.getElementById("passwordError").innerText = "";
  document.getElementById("confirmError").innerText = "";

  if (!email.includes("@")) {
    document.getElementById("emailError").innerText = "Invalid email";
    valid = false;
  }

  if (password.length < 8) {
    document.getElementById("passwordError").innerText = "Minimum 8 characters required";
    valid = false;
  }

  if (password !== confirm) {
    document.getElementById("confirmError").innerText = "Passwords do not match";
    valid = false;
  }

  if (valid) navigate("success");
}

loadSignup();
