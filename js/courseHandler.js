const createCourseCard = (course) => {
  const courseCardItem = document.createElement("li");
  const courseCardArticle = document.createElement("article");

  const courseCardImage = document.createElement("img");
  courseCardImage.src = course.courseImgUrl;
  courseCardImage.alt = `Banner för ${course.courseTitle} (${course.courseCode})`;

  const courseCardHeading = document.createElement("h3");
  courseCardHeading.textContent = `${course.courseTitle} (${course.courseCode})`;

  const courseCardText = document.createElement("p");
  courseCardText.textContent = course.courseDescription;

  const courseDetailList = document.createElement("dl");
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const courseDetails = [
    ["Kursens startdatum", course.courseStartDate],
    ["Kursens slutdatum", course.courseEndDate],
    ["Varaktighet", `${course.courseDurationDays} dagar`],
    ["Kursformat", courseFormats[course.courseFormat]],
    ["Pris", `${course.coursePrice.toLocaleString("sv-SE")} kr`],
  ];

  if (course.courseIsPopular) {
    courseCardItem.classList.add("popular");
  }

  for (const [courseDetailLabel, courseDetailValue] of courseDetails) {
    const courseDetailTerm = document.createElement("dt");
    courseDetailTerm.textContent = courseDetailLabel;

    const courseDetailDefinition = document.createElement("dd");
    courseDetailDefinition.textContent = courseDetailValue;

    courseDetailList.append(courseDetailTerm, courseDetailDefinition);
  }

  courseCardArticle.append(
    courseCardImage,
    courseCardHeading,
    courseCardText,
    courseDetailList,
  );

  if (loggedInUser && !loggedInUser.userIsAdmin) {
    const courseBookingBtn = document.createElement("button");

    courseBookingBtn.textContent = "Boka kurs";
    courseCardArticle.appendChild(courseBookingBtn);

    courseBookingBtn.addEventListener("click", () =>
      handleBookingDialog(course),
    );
  }

  courseCardItem.append(courseCardArticle);
  return courseCardItem;
};

const displayCourses = (courses) => {
  const courseSection = document.querySelector("main section");

  while (courseSection.firstChild) {
    courseSection.removeChild(courseSection.firstChild);
  }

  const courseHeading = document.createElement("h2");
  courseHeading.textContent = "Våra kurser";

  courseSection.appendChild(courseHeading);

  if (courses.length === 0) {
    const courseEmptyMessage = document.createElement("p");
    courseEmptyMessage.textContent =
      "Just nu har vi tyvärr inga pågående kurser.";

    courseSection.appendChild(courseEmptyMessage);
    return;
  }

  const coursePopular = courses.filter((course) => course.courseIsPopular);
  const courseOther = courses.filter((course) => !course.courseIsPopular);
  const courseList = document.createElement("ul");

  for (const course of coursePopular) {
    courseList.appendChild(createCourseCard(course));
  }

  courseSection.appendChild(courseList);

  const courseShowMoreBtn = document.createElement("button");
  courseShowMoreBtn.textContent = "Visa fler kurser";
  courseSection.appendChild(courseShowMoreBtn);

  courseShowMoreBtn.addEventListener("click", () => {
    for (const course of courseOther) {
      courseList.appendChild(createCourseCard(course));
    }

    courseShowMoreBtn.remove();
  });
};
