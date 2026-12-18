const loginNavBtn = document.querySelector("#login-nav-btn");
const loginDialog = document.querySelector("#login-dialog");
const loginDialogCloseBtn = document.querySelector("#login-dialog-close-btn");
const loginForm = document.querySelector("#login-dialog form");
const loginUserName = document.querySelector("#user-name");
const loginPassword = document.querySelector("#password");
const loginMessage = document.querySelector("#login-message");

const handleLoginSubmit = (login) => {
  login.preventDefault();

  const availableUsers = getFromStorage("users");

  const loginUser = availableUsers.find(
    (user) =>
      user.userName === loginUserName.value &&
      user.userPassword === loginPassword.value,
  );

  if (!loginUser) {
    loginMessage.textContent = "Fel användarnamn eller lösenord.";
    return;
  }

  const loggedInUser = {
    userId: loginUser.userId,
    userName: loginUser.userName,
    userIsAdmin: loginUser.userIsAdmin,
    userEmail: loginUser.userEmail,
    userPhoneNumber: loginUser.userPhoneNumber,
    userAdress: loginUser.userAdress,
  };

  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

  loginUserName.value = "";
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
