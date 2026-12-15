const initApp = () => {
  if (!localStorage.getItem("courses")) {
    localStorage.setItem("courses", JSON.stringify(courses));
  }

  if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  const coursesAvailable = getFromStorage("courses");
  const mainNavLinks = cmsNavLinks;

  handleMainNav(mainNavLinks);
  displayCourses(coursesAvailable);
};

const handleMainNav = (links) => {
  const nav = document.querySelector("nav");
  const ul = document.createElement("ul");
  nav.appendChild(ul);

  for (let link of links) {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.textContent = link.title;

    li.appendChild(anchor);
    ul.appendChild(li);
  }
};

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

  const courseDetails = [
    ["Kurs start", course.courseStartDate],
    ["Varaktighet", `${course.courseDurationDays} dagar`],
    ["Kursformat", course.courseFormat],
    ["Kurs start", course.courseIsBookable ? "Ja" : "Nej"],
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

  courseCard.append(courseArticle);
  return courseCard;
};

const displayCourses = (courses) => {
  const courseSection = document.querySelector("section");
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

document.addEventListener("DOMContentLoaded", initApp);
