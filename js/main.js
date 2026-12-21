const initApp = () => {
  if (!localStorage.getItem("courses")) {
    localStorage.setItem("courses", JSON.stringify(courses));
  }

  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  const coursesFromStorage = getFromStorage("courses");

  displayCourses(coursesFromStorage);
};

document.addEventListener("DOMContentLoaded", initApp);
