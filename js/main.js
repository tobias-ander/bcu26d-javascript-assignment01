const initApp = () => {};

const coursesAvailable = courses;

const displayCourses = () => {
  const courseList = document
    .querySelector("section")
    .appendChild(document.createElement("ul"));

  for (let item of coursesAvailable) {
    const courseCard = courseList.appendChild(
      document.createElement("article"),
    );

    courseCard.innerHTML = `
    <img src="${item.courseImgUrl}" alt="#" />
    <h3>${item.courseTitle} (${item.courseCode})</h3>
    <p>${item.courseDescription}</p>
    <dl>
      <dt>Start</dt><dd>${item.courseStartDate}</dd>
      <dt>Varaktighet</dt><dd>${item.courseDurationDays} Dagar</dd>
      <dt>Kursformat</dt><dd>${item.courseFormat}</dd>
    </dl>`;
  }
};

displayCourses();
document.addEventListener("DOMContentLoaded", initApp);
