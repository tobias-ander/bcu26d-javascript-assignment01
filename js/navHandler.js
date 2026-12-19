const logoutBtn = document.querySelector("#logout-btn");

const handleMainNav = (links) => {
  const nav = document.querySelector("nav");
  const navLinkPrefix = location.href.includes("/pages/") ? "../" : "";
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userIsNotAdmin = loggedInUser && !loggedInUser.userIsAdmin;
  const userIsAdmin = loggedInUser && loggedInUser.userIsAdmin;

  while (nav.firstChild) {
    nav.removeChild(nav.firstChild);
  }

  const ul = document.createElement("ul");
  nav.appendChild(ul);

  for (let link of links) {
    const li = document.createElement("li");

    const anchor = document.createElement("a");
    anchor.textContent = link.title;
    anchor.href = `${navLinkPrefix}${link.url}`;

    if (
      link.access === "all" ||
      (link.access === "user" && userIsNotAdmin) ||
      (link.access === "admin" && userIsAdmin)
    ) {
      li.appendChild(anchor);
      ul.appendChild(li);
    }
  }
};

const handleLogOutEvent = () => {
  localStorage.removeItem("loggedInUser");
  location.href = "../index.html";
};

if (logoutBtn) {
  logoutBtn.addEventListener("click", handleLogOutEvent);
}

document.addEventListener("DOMContentLoaded", () => handleMainNav(navLinks));
