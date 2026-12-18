const createCourseCard = (course) => {
  const courseCard = document.createElement("li");
  const courseArticle = document.createElement("article");

  const courseImage = document.createElement("img");
  courseImage.src = course.courseImgUrl;
  courseImage.alt = `Banner för ${course.courseTitle} (${course.courseCode})`;

  const courseTitle = document.createElement("h3");
  courseTitle.textContent = `${course.courseTitle} (${course.courseCode})`;

  const courseDescription = document.createElement("p");
  courseDescription.textContent = course.courseDescription;

  const courseDetailList = document.createElement("dl");
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const courseDetails = [
    ["Kurs start", course.courseStartDate],
    ["Varaktighet", `${course.courseDurationDays} dagar`],
    ["Kursformat", course.courseFormat],
  ];

  if (course.courseIsPopular) {
    courseCard.classList.add("popular");
  }

  for (const [courseDetailLabel, courseDetailValue] of courseDetails) {
    const courseDetailsTerm = document.createElement("dt");
    courseDetailsTerm.textContent = courseDetailLabel;

    const courseDetailsDefinition = document.createElement("dd");
    courseDetailsDefinition.textContent = courseDetailValue;

    courseDetailList.append(courseDetailsTerm, courseDetailsDefinition);
  }

  courseArticle.append(
    courseImage,
    courseTitle,
    courseDescription,
    courseDetailList,
  );

  if (course.courseIsBookable && loggedInUser && !loggedInUser.userIsAdmin) {
    const courseBookingBtn = document.createElement("button");

    courseBookingBtn.textContent = "Boka kurs";
    courseArticle.appendChild(courseBookingBtn);

    courseBookingBtn.addEventListener("click", () =>
      handleBookingDialog(course),
    );
  }

  if (!course.courseIsBookable) {
    const courseFullyBooked = document.createElement("p");
    courseFullyBooked.textContent = "Alla platser är tyvärr bokade.";
    courseArticle.appendChild(courseFullyBooked);
  }

  courseCard.append(courseArticle);
  return courseCard;
};

const displayCourses = (courses) => {
  const courseSection = document.querySelector("main section");

  while (courseSection.firstChild) {
    courseSection.removeChild(courseSection.firstChild);
  }

  const sectionHeading = document.createElement("h2");
  sectionHeading.textContent = "Våra kurser";

  courseSection.appendChild(sectionHeading);

  if (courses.length === 0) {
    const noCoursesAvailable = document.createElement("p");
    noCoursesAvailable.textContent =
      "Just nu har vi tyvärr inga pågående kurser.";

    courseSection.appendChild(noCoursesAvailable);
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
