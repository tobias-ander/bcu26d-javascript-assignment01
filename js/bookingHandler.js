const bookingDialog = document.querySelector("#booking-dialog");
const bookingDialogCloseBtn = document.querySelector(
  "#booking-dialog-close-btn",
);
const bookingDialogHeading = document.querySelector("#booking-dialog h4");
const bookingDialogText = document.querySelector("#booking-dialog p");
const bookingForm = document.querySelector("#booking-dialog form");
const bookingFormatSelect = document.querySelector("#booking-format");
const bookingFirstNameInput = document.querySelector(
  "#booking-user-first-name",
);
const bookingLastNameInput = document.querySelector("#booking-user-last-name");
const bookingStreetInput = document.querySelector("#booking-user-street");
const bookingPostalCodeInput = document.querySelector(
  "#booking-user-postal-code",
);
const bookingCityInput = document.querySelector("#booking-user-city");
const bookingEmailInput = document.querySelector("#booking-user-email");
const bookingPhoneInput = document.querySelector("#booking-user-phone");

let bookingSelectedCourse;

const updateBookingFormat = (course) => {
  let courseFormatOptions = [course.courseFormat];

  if (course.courseFormat === 2) {
    courseFormatOptions = [0, 1];
  }

  while (bookingFormatSelect.firstChild) {
    bookingFormatSelect.removeChild(bookingFormatSelect.firstChild);
  }

  for (const courseFormatOption of courseFormatOptions) {
    const bookingFormatOption = document.createElement("option");

    bookingFormatOption.value = courseFormatOption;
    bookingFormatOption.textContent = courseFormats[courseFormatOption];
    bookingFormatSelect.appendChild(bookingFormatOption);
  }
};

const handleBookingDialog = (course) => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  bookingSelectedCourse = course;
  bookingFirstNameInput.value = loggedInUser.userFirstName;
  bookingLastNameInput.value = loggedInUser.userLastName;
  bookingStreetInput.value = loggedInUser.userAdressStreet;
  bookingPostalCodeInput.value = loggedInUser.userAdressPostalCode;
  bookingCityInput.value = loggedInUser.userAdressCity;
  bookingEmailInput.value = loggedInUser.userEmail;
  bookingPhoneInput.value = loggedInUser.userPhoneNumber;
  updateBookingFormat(course);

  bookingForm.style.display = "flex";
  bookingDialogHeading.textContent = "Boka kurs";
  bookingDialogText.textContent =
    "Stämmer dina uppgifter? Fyll annars i dina rätta uppgifter.";

  bookingDialog.showModal();
};

const handleBookingSubmit = (bookingSubmit) => {
  bookingSubmit.preventDefault();

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const users = getFromStorage("users");

  const currentUser = users.find((user) => user.userId === loggedInUser.userId);

  const userAlreadyBooked = currentUser.userCourses.filter(
    (courseId) => courseId === bookingSelectedCourse.courseId,
  );

  if (userAlreadyBooked.length > 0) {
    bookingForm.style.display = "none";
    bookingDialogHeading.textContent = `Du är redan bokad för kursen ${bookingSelectedCourse.courseTitle} (${bookingSelectedCourse.courseCode})`;
    bookingDialogText.textContent = `Se "Mina sidor" för mer information.`;
    return;
  }

  const newBooking = {
    userId: loggedInUser.userId,
    courseId: bookingSelectedCourse.courseId,
    courseCode: bookingSelectedCourse.courseCode,
    courseTitle: bookingSelectedCourse.courseTitle,
    bookingFormat: parseInt(bookingFormatSelect.value),
    bookingUserFirstName: bookingFirstNameInput.value,
    bookingUserLastName: bookingLastNameInput.value,
    bookingUserStreet: bookingStreetInput.value,
    bookingUserPostalCode: bookingPostalCodeInput.value,
    bookingUserCity: bookingCityInput.value,
    bookingUserEmail: bookingEmailInput.value,
    bookingUserPhone: bookingPhoneInput.value,
  };

  currentUser.userCourses.push(bookingSelectedCourse.courseId);
  localStorage.setItem("users", JSON.stringify(users));
  writeToStorage(newBooking, "bookings");

  bookingForm.style.display = "none";
  bookingDialogHeading.textContent = `Tack ${loggedInUser.userFirstName} för din bokning av kursen ${bookingSelectedCourse.courseTitle} (${bookingSelectedCourse.courseCode}).`;
  bookingDialogText.textContent = `Snart kommer du att få mer information via din e-post (${bookingEmailInput.value}).`;
};

bookingDialogCloseBtn.addEventListener("click", () => bookingDialog.close());
bookingForm.addEventListener("submit", handleBookingSubmit);
