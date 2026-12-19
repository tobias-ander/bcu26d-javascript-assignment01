const loginNavBtn = document.querySelector("#login-nav-btn");
const loginDialog = document.querySelector("#login-dialog");
const loginDialogCloseBtn = document.querySelector("#login-dialog-close-btn");
const loginForm = document.querySelector("#login-dialog form");
const loginEmail = document.querySelector("#login-email");
const loginPassword = document.querySelector("#password");
const loginMessage = document.querySelector("#login-message");

const handleLoginSubmit = (login) => {
  login.preventDefault();

  const availableUsers = getFromStorage("users");

  const loginUser = availableUsers.find(
    (user) =>
      user.userEmail === loginEmail.value &&
      user.userPassword === loginPassword.value,
  );

  if (!loginUser) {
    loginMessage.textContent = "Fel e-post eller lösenord.";
    return;
  }

  const loggedInUser = {
    userId: loginUser.userId,
    userFirstName: loginUser.userFirstName,
    userLastName: loginUser.userLastName,
    userIsAdmin: loginUser.userIsAdmin,
    userEmail: loginUser.userEmail,
    userPhoneNumber: loginUser.userPhoneNumber,
    userAdressStreet: loginUser.userAdressStreet,
    userAdressPostalCode: loginUser.userAdressPostalCode,
    userAdressCity: loginUser.userAdressCity,
  };

  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

  loginEmail.value = "";
  loginPassword.value = "";
  loginMessage.textContent = "";

  loginDialog.close();
  updateLoginNavBtn();
  handleMainNav(navLinks);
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
    handleMainNav(navLinks);
    return;
  }

  loginDialog.showModal();
};

loginNavBtn.addEventListener("click", handleLoginNavBtnClick);
loginDialogCloseBtn.addEventListener("click", () => loginDialog.close());
loginForm.addEventListener("submit", handleLoginSubmit);
updateLoginNavBtn();
