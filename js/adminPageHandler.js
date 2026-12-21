const courseForm = document.querySelector("#add-course form");
const courseList = document.createElement("ul");

const initAdminPage = () => {
  const courses = getFromStorage("courses");
  const bookings = getFromStorage("bookings");
  const courseSection = document.querySelector("#manage-courses");
  const courseHeading = document.createElement("h2");

  courseHeading.textContent = "Hantera befintliga kurser";
  for (const course of courses) {
    courseList.appendChild(createCourseItem(course));
  }
  courseSection.append(courseHeading, courseList);
  displayBookings(bookings);
};

const createCourseItem = (course) => {
  const courseItem = document.createElement("li");
  const courseDeleteBtn = document.createElement("button");

  courseItem.textContent = `${course.courseTitle} (${course.courseCode})`;
  courseDeleteBtn.textContent = "Ta bort";
  courseItem.appendChild(courseDeleteBtn);

  courseDeleteBtn.addEventListener("click", () =>
    deleteCourse(course, courseItem),
  );

  return courseItem;
};

const deleteCourse = (course, courseItem) => {
  const courses = getFromStorage("courses");
  const users = getFromStorage("users");
  const bookings = getFromStorage("bookings");

  const courseRemaining = courses.filter(
    (storedCourse) => storedCourse.courseId !== course.courseId,
  );

  const bookingRemaining = bookings.filter(
    (booking) => booking.courseId !== course.courseId,
  );

  localStorage.setItem("courses", JSON.stringify(courseRemaining));

  for (const user of users) {
    let userCourseIds = user.userCourses;
    userCourseIds = userCourseIds.filter(
      (courseId) => courseId !== course.courseId,
    );
    user.userCourses = userCourseIds;
  }

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("bookings", JSON.stringify(bookingRemaining));
  displayBookings(bookingRemaining);

  courseItem.remove();
};

const handleCourseFormSubmit = (newCourseSubmit) => {
  newCourseSubmit.preventDefault();

  const courses = getFromStorage("courses");

  const courseTitleInput = document.querySelector("#course-title");
  const courseCodeInput = document.querySelector("#course-code");
  const courseDescriptionInput = document.querySelector("#course-description");
  const courseStartDateInput = document.querySelector("#course-start-date");
  const courseEndDateInput = document.querySelector("#course-end-date");
  const courseFormatSelect = document.querySelector("#course-format");
  const courseImageSelect = document.querySelector("#course-image");
  const coursePriceInput = document.querySelector("#course-price");
  const courseIsPopularCheckbox = document.querySelector("#course-is-popular");
  const courseMessage = document.querySelector("#add-course-message");

  const courseStartDate = Date.parse(courseStartDateInput.value);
  const courseEndDate = Date.parse(courseEndDateInput.value);
  const millisecondsPerDay = 1000 * 3600 * 24;
  const courseDateDifference = courseEndDate - courseStartDate;
  const courseDurationDays = courseDateDifference / millisecondsPerDay + 1;
  const newCourseId = courses.length === 0 ? 0 : courses.at(-1).courseId + 1;

  const newCourse = {
    courseId: newCourseId,
    courseTitle: courseTitleInput.value,
    courseCode: courseCodeInput.value,
    courseDurationDays: courseDurationDays,
    courseFormat: parseInt(courseFormatSelect.value),
    courseImgUrl: courseImageSelect.value,
    courseStartDate: courseStartDateInput.value,
    courseEndDate: courseEndDateInput.value,
    courseDescription: courseDescriptionInput.value,
    coursePrice: parseInt(coursePriceInput.value),
    courseIsPopular: courseIsPopularCheckbox.checked,
  };

  if (courseEndDate < courseStartDate) {
    courseMessage.textContent = "Slutdatumet kan inte vara före startdatumet";
    return;
  }

  writeToStorage(newCourse, "courses");
  courseList.appendChild(createCourseItem(newCourse));
  courseForm.reset();
  courseMessage.textContent = `Kursen ${newCourse.courseTitle} (${newCourse.courseCode}) är nu tillagd.`;
};

const displayBookings = (bookings) => {
  const bookingSection = document.querySelector("#bookings");
  const bookingHeading = document.createElement("h2");
  const bookingList = document.createElement("ul");

  bookingHeading.textContent = "Kundbokningar";

  while (bookingSection.firstChild) {
    bookingSection.removeChild(bookingSection.firstChild);
  }

  for (const booking of bookings) {
    const bookingItem = document.createElement("li");

    bookingItem.textContent = `${booking.bookingUserFirstName} ${booking.bookingUserLastName}: ${booking.courseTitle} (${booking.courseCode})`;
    bookingList.appendChild(bookingItem);
  }

  bookingSection.append(bookingHeading, bookingList);
};

courseForm.addEventListener("submit", handleCourseFormSubmit);
document.addEventListener("DOMContentLoaded", initAdminPage);
