const initUserPage = () => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const allCourses = getFromStorage("courses");
  const allUsers = getFromStorage("users");
  const userObject = allUsers.find(
    (user) => user.userId === currentUser.userId,
  );

  const userInfoSection = document.querySelector("#user-page-info");
  const userCourseSection = document.querySelector("#user-page-courses");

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

  const userCourseHeading = document.createElement("h2");
  const userCourseList = document.createElement("ul");

  userInfoHeading.textContent = "Mina uppgifter";

  for (const [userInfoLabel, userInfoValue] of userInfoDetails) {
    const userInfoTerm = document.createElement("dt");
    const userInfoDefinition = document.createElement("dd");

    userInfoTerm.textContent = userInfoLabel;
    userInfoDefinition.textContent = userInfoValue;
    userInfoList.append(userInfoTerm, userInfoDefinition);
  }

  userInfoSection.append(userInfoHeading, userInfoList);

  userCourseHeading.textContent = "Mina bokade kurser";

  if (userObject.userCourses.length === 0) {
    const userCourseEmptyMessage = document.createElement("p");
    userCourseEmptyMessage.textContent = "Du har inga bokade kurser";

    userCourseSection.append(userCourseHeading, userCourseEmptyMessage);
    return;
  }

  for (const courseId of userObject.userCourses) {
    const bookedCourse = allCourses.find(
      (course) => course.courseId === courseId,
    );

    const userCourseItem = document.createElement("li");

    userCourseItem.textContent = `${bookedCourse.courseTitle} (${bookedCourse.courseCode})`;
    userCourseList.append(userCourseItem);
  }

  userCourseSection.append(userCourseHeading, userCourseList);
};

document.addEventListener("DOMContentLoaded", initUserPage);
