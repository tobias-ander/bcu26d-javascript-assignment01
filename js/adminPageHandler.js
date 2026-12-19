const initAdminPage = () => {
  const allCourses = getFromStorage("courses");
  const adminPageCourses = document.querySelector("#admin-page-courses");
  const adminCoursesHeading = document.createElement("h2");
  const adminCoursesList = document.createElement("ul");
  const adminAddCoursesHeading = document.createElement("h2");

  adminCoursesHeading.textContent = "Hantera befintliga kurser";
  for (const course of allCourses) {
    adminCoursesList.appendChild(handleAdminCourseItems(course));
  }
  adminPageCourses.append(adminCoursesHeading, adminCoursesList);
};

const handleAdminCourseItems = (course) => {
  const adminCourseItem = document.createElement("li");
  const adminCourseDeleteBtn = document.createElement("button");

  adminCourseItem.textContent = `${course.courseTitle} (${course.courseCode})`;
  adminCourseDeleteBtn.textContent = "Ta bort";
  adminCourseItem.appendChild(adminCourseDeleteBtn);

  adminCourseDeleteBtn.addEventListener("click", () =>
    handleAdminDeleteCourse(course, adminCourseItem),
  );

  return adminCourseItem;
};

const handleAdminDeleteCourse = (course, adminCourseItem) => {
  const allCourses = getFromStorage("courses");
  const adminRemainingCourses = allCourses.filter(
    (storedCourse) => storedCourse.courseId !== course.courseId,
  );

  localStorage.setItem("courses", JSON.stringify(adminRemainingCourses));

  const allUsers = getFromStorage("users");
  for (const user of allUsers) {
    let userCourseIds = user.userCourses;
    userCourseIds = userCourseIds.filter(
      (courseId) => courseId !== course.courseId,
    );
    user.userCourses = userCourseIds;
  }

  localStorage.setItem("users", JSON.stringify(allUsers));

  adminCourseItem.remove();
};

const handleAdminNewCourse = () => {};

document.addEventListener("DOMContentLoaded", initAdminPage);
