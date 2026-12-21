const logoutBtn = document.querySelector("#logout-btn");

const updateMainNav = (links) => {
  const nav = document.querySelector("nav");
  const navLinkPrefix = location.href.includes("/pages/") ? "../" : "";
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userIsNotAdmin = loggedInUser && !loggedInUser.userIsAdmin;
  const userIsAdmin = loggedInUser && loggedInUser.userIsAdmin;

  while (nav.firstChild) {
    nav.removeChild(nav.firstChild);
  }

  const navList = document.createElement("ul");
  nav.appendChild(navList);

  for (const link of links) {
    const navItem = document.createElement("li");

    const navLink = document.createElement("a");
    navLink.textContent = link.title;
    navLink.href = `${navLinkPrefix}${link.url}`;

    if (
      link.access === "all" ||
      (link.access === "user" && userIsNotAdmin) ||
      (link.access === "admin" && userIsAdmin)
    ) {
      navItem.appendChild(navLink);
      navList.appendChild(navItem);
    }
  }
};

const handleLogoutBtnClick = () => {
  localStorage.removeItem("loggedInUser");
  location.href = "../index.html";
};

if (logoutBtn) {
  logoutBtn.addEventListener("click", handleLogoutBtnClick);
}

document.addEventListener("DOMContentLoaded", () => updateMainNav(navLinks));
