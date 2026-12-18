const initApp = () => {
  if (!localStorage.getItem("courses")) {
    localStorage.setItem("courses", JSON.stringify(courses));
  }

  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  const coursesAvailable = getFromStorage("courses");
  const mainNavLinks = navLinks;

  handleMainNav(mainNavLinks);
  displayCourses(coursesAvailable);
};

const handleMainNav = (links) => {
  const nav = document.querySelector("nav");
  const ul = document.createElement("ul");
  const navLinkPrefix = location.href.includes("/pages/") ? "../" : "";
  nav.appendChild(ul);

  for (let link of links) {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = `${navLinkPrefix}${link.url}`;
    anchor.textContent = link.title;

    li.appendChild(anchor);
    ul.appendChild(li);
  }
};

document.addEventListener("DOMContentLoaded", initApp);
