const loginNavBtn = document.querySelector("#login-nav-btn");
const loginDialog = document.querySelector("#login-dialog");
const loginDialogCloseBtn = document.querySelector("#login-dialog-close-btn");
const loginForm = document.querySelector("#login-dialog form");
const loginEmailInput = document.querySelector("#login-email");
const loginPasswordInput = document.querySelector("#login-password");
const loginMessage = document.querySelector("#login-message");

const handleLoginSubmit = (loginSubmit) => {
  loginSubmit.preventDefault();

  const users = getFromStorage("users");

  const matchingUser = users.find(
    (user) =>
      user.userEmail === loginEmailInput.value &&
      user.userPassword === loginPasswordInput.value,
  );

  if (!matchingUser) {
    loginMessage.textContent = "Fel e-post eller lösenord.";
    return;
  }

  const loggedInUser = {
    userId: matchingUser.userId,
    userFirstName: matchingUser.userFirstName,
    userLastName: matchingUser.userLastName,
    userIsAdmin: matchingUser.userIsAdmin,
    userEmail: matchingUser.userEmail,
    userPhoneNumber: matchingUser.userPhoneNumber,
    userAdressStreet: matchingUser.userAdressStreet,
    userAdressPostalCode: matchingUser.userAdressPostalCode,
    userAdressCity: matchingUser.userAdressCity,
  };

  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

  loginEmailInput.value = "";
  loginPasswordInput.value = "";
  loginMessage.textContent = "";

  loginDialog.close();
  updateLoginNavBtn();
  updateMainNav(navLinks);
  displayCourses(getFromStorage("courses"));
};

const updateLoginNavBtn = () => {
  if (localStorage.getItem("loggedInUser")) {
    loginNavBtn.textContent = "Logga ut";
    return;
  }

  loginNavBtn.textContent = "Logga in";
};

const handleLoginNavBtnClick = () => {
  if (localStorage.getItem("loggedInUser")) {
    localStorage.removeItem("loggedInUser");
    displayCourses(getFromStorage("courses"));
    updateLoginNavBtn();
    updateMainNav(navLinks);
    return;
  }

  loginDialog.showModal();
};

loginNavBtn.addEventListener("click", handleLoginNavBtnClick);
loginDialogCloseBtn.addEventListener("click", () => loginDialog.close());
loginForm.addEventListener("submit", handleLoginSubmit);
updateLoginNavBtn();
