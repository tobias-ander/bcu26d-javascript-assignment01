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

let userSelectedCourse;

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
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  userSelectedCourse = course;
  bookingFirstNameInput.value = currentUser.userFirstName;
  bookingLastNameInput.value = currentUser.userLastName;
  bookingStreetInput.value = currentUser.userAdressStreet;
  bookingPostalCodeInput.value = currentUser.userAdressPostalCode;
  bookingCityInput.value = currentUser.userAdressCity;
  bookingEmailInput.value = currentUser.userEmail;
  bookingPhoneInput.value = currentUser.userPhoneNumber;
  updateBookingFormat(course);

  bookingForm.style.display = "block";
  bookingDialogHeading.textContent = "Boka kurs";
  bookingDialogText.textContent =
    "Stämmer dina uppgifter? Fyll annars i dina rätta uppgifter.";

  bookingDialog.showModal();
};

const handleBookingSubmit = (booking) => {
  booking.preventDefault();

  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const allUsers = getFromStorage("users");

  const userObject = allUsers.find(
    (user) => user.userId === currentUser.userId,
  );

  const userAlreadyBooked = userObject.userCourses.filter(
    (courseId) => courseId === userSelectedCourse.courseId,
  );

  if (userAlreadyBooked.length > 0) {
    bookingForm.style.display = "none";
    bookingDialogHeading.textContent = `Du är redan bokad för kursen ${userSelectedCourse.courseTitle} (${userSelectedCourse.courseCode})`;
    bookingDialogText.textContent = `Se "Mina sidor" för mer information.`;
    return;
  }

  const newUserBooking = {
    userId: currentUser.userId,
    courseId: userSelectedCourse.courseId,
    courseCode: userSelectedCourse.courseCode,
    courseTitle: userSelectedCourse.courseTitle,
    bookingFormat: parseInt(bookingFormatSelect.value),
    bookingUserFirstName: bookingFirstNameInput.value,
    bookingUserLastName: bookingLastNameInput.value,
    bookingUserStreet: bookingStreetInput.value,
    bookingUserPostalCode: bookingPostalCodeInput.value,
    bookingUserCity: bookingCityInput.value,
    bookingUserEmail: bookingEmailInput.value,
    bookingUserPhone: bookingPhoneInput.value,
  };

  userObject.userCourses.push(userSelectedCourse.courseId);
  localStorage.setItem("users", JSON.stringify(allUsers));
  writeToStorage(newUserBooking, "bookings");

  bookingForm.style.display = "none";
  bookingDialogHeading.textContent = `Tack ${currentUser.userFirstName} för din bokning av kursen ${userSelectedCourse.courseTitle} (${userSelectedCourse.courseCode}).`;
  bookingDialogText.textContent = `Snart kommer du att få mer information via din e-post (${bookingEmailInput.value}).`;
};

bookingDialogCloseBtn.addEventListener("click", () => bookingDialog.close());
bookingForm.addEventListener("submit", handleBookingSubmit);
