const loginToggle =
document.getElementById(
  "loginToggle"
);

const signupToggle =
document.getElementById(
  "signupToggle"
);

const authToggle =
document.querySelector(
  ".auth-toggle"
);

const signupFields =
document.querySelectorAll(
  ".signup-field"
);

const submitBtn =
document.getElementById(
  "submitBtn"
);

let isLogin = true;

/* =========================
   LOGIN MODE
========================= */

loginToggle.addEventListener(
  "click",
  () => {

    isLogin = true;

    loginToggle.classList.add(
      "active"
    );

    signupToggle.classList.remove(
      "active"
    );

    authToggle.classList.remove(
      "signup-mode"
    );

    signupFields.forEach(
      field => {
        field.classList.add(
          "hidden"
        );
      }
    );

    submitBtn.textContent =
      "Login";
  }
);

/* =========================
   SIGNUP MODE
========================= */

signupToggle.addEventListener(
  "click",
  () => {

    isLogin = false;

    signupToggle.classList.add(
      "active"
    );

    loginToggle.classList.remove(
      "active"
    );

    authToggle.classList.add(
      "signup-mode"
    );

    signupFields.forEach(
      field => {
        field.classList.remove(
          "hidden"
        );
      }
    );

    submitBtn.textContent =
      "Create Account";
  }
);

/* =========================
   TEMP LOGIN REDIRECT
========================= */

document
.getElementById(
  "authForm"
)
.addEventListener(
  "submit",
  (e) => {

    e.preventDefault();

    window.location.href =
      "dashboard.html";
  }
);