const initUserPage = () => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const allCourses = getFromStorage("courses");
  const allUsers = getFromStorage("users");
  const userObject = allUsers.find(
    (user) => user.userId === currentUser.userId,
  );

  const userPageInfo = document.querySelector("#user-page-info");
  const userPageCourses = document.querySelector("#user-page-courses");

  const userInfoHeading = document.createElement("h2");
  const userInfoList = document.createElement("dl");
  const userInfoDetails = [
    ["Namn", `${currentUser.userFirstName} ${currentUser.userLastName}`],
    ["E-post", currentUser.userEmail],
    ["Mobilnummer", currentUser.userPhoneNumber],
    [
      "Faktureringsadress",
      `${currentUser.userAdressStreet}, ${currentUser.userAdressPostalCode} ${currentUser.userAdressCity}`,
    ],
  ];

  const userCoursesHeading = document.createElement("h2");
  const userCoursesList = document.createElement("ul");

  userInfoHeading.textContent = "Mina uppgifter";

  for (const [userInfoLabel, userInfoValue] of userInfoDetails) {
    const userInfoTerm = document.createElement("dt");
    const userInfoDefinition = document.createElement("dd");

    userInfoTerm.textContent = userInfoLabel;
    userInfoDefinition.textContent = userInfoValue;
    userInfoList.append(userInfoTerm, userInfoDefinition);
  }

  userPageInfo.append(userInfoHeading, userInfoList);

  userCoursesHeading.textContent = "Mina bokade kurser";

  if (userObject.userCourses.length === 0) {
    const userNoCourses = document.createElement("p");
    userNoCourses.textContent = "Du har inga bokade kurser";

    userPageCourses.append(userCoursesHeading, userNoCourses);
    return;
  }

  for (const courseId of userObject.userCourses) {
    const bookedCourse = allCourses.find(
      (course) => course.courseId === courseId,
    );

    const userCourseListItem = document.createElement("li");

    userCourseListItem.textContent = `${bookedCourse.courseTitle} (${bookedCourse.courseCode})`;
    userCoursesList.append(userCourseListItem);
  }

  userPageCourses.append(userCoursesHeading, userCoursesList);
};

document.addEventListener("DOMContentLoaded", initUserPage);
