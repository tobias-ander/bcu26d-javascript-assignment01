const bookingDialog = document.querySelector("#booking-dialog");
const bookingDialogCloseBtn = document.querySelector(
  "#booking-dialog-close-btn",
);
const bookingDialogTitle = document.querySelector("#booking-dialog h4");
const bookingDialogParagraph = document.querySelector("#booking-dialog p");
const bookingForm = document.querySelector("#booking-dialog form");
const bookingFormat = document.querySelector("#booking-format");
const bookingUserFirstName = document.querySelector("#booking-user-first-name");
const bookingUserLastName = document.querySelector("#booking-user-last-name");
const bookingUserStreet = document.querySelector("#booking-user-street");
const bookingUserPostalCode = document.querySelector(
  "#booking-user-postal-code",
);
const bookingUserCity = document.querySelector("#booking-user-city");
const bookingUserEmail = document.querySelector("#booking-user-email");
const bookingUserPhone = document.querySelector("#booking-user-phone");

let userSelectedCourse;

const updateBookingFormat = (course) => {
  let courseFormatOptions = [course.courseFormat];

  if (course.courseFormat === 2) {
    courseFormatOptions = [0, 1];
  }

  while (bookingFormat.firstChild) {
    bookingFormat.removeChild(bookingFormat.firstChild);
  }

  for (const courseFormatOption of courseFormatOptions) {
    const bookingFormatOption = document.createElement("option");

    bookingFormatOption.value = courseFormatOption;
    bookingFormatOption.textContent = courseFormats[courseFormatOption];
    bookingFormat.appendChild(bookingFormatOption);
  }
};

const handleBookingDialog = (course) => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  userSelectedCourse = course;
  bookingUserFirstName.value = currentUser.userFirstName;
  bookingUserLastName.value = currentUser.userLastName;
  bookingUserStreet.value = currentUser.userAdressStreet;
  bookingUserPostalCode.value = currentUser.userAdressPostalCode;
  bookingUserCity.value = currentUser.userAdressCity;
  bookingUserEmail.value = currentUser.userEmail;
  bookingUserPhone.value = currentUser.userPhoneNumber;
  updateBookingFormat(course);

  bookingForm.style.display = "block";
  bookingDialogTitle.textContent = "Boka kurs";
  bookingDialogParagraph.textContent =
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
    bookingDialogTitle.textContent = `Du är redan bokad för kursen ${userSelectedCourse.courseTitle} (${userSelectedCourse.courseCode})`;
    bookingDialogParagraph.textContent = `Se "Mina sidor" för mer information.`;
    return;
  }

  const newUserBooking = {
    userId: currentUser.userId,
    courseId: userSelectedCourse.courseId,
    courseCode: userSelectedCourse.courseCode,
    courseTitle: userSelectedCourse.courseTitle,
    bookingFormat: parseInt(bookingFormat.value),
    bookingUserFirstName: bookingUserFirstName.value,
    bookingUserLastName: bookingUserLastName.value,
    bookingUserStreet: bookingUserStreet.value,
    bookingUserPostalCode: bookingUserPostalCode.value,
    bookingUserCity: bookingUserCity.value,
    bookingUserEmail: bookingUserEmail.value,
    bookingUserPhone: bookingUserPhone.value,
  };

  userObject.userCourses.push(userSelectedCourse.courseId);
  localStorage.setItem("users", JSON.stringify(allUsers));
  writeToStorage(newUserBooking, "bookings");

  bookingForm.style.display = "none";
  bookingDialogTitle.textContent = `Tack ${currentUser.userFirstName} för din bokning av kursen ${userSelectedCourse.courseTitle} (${userSelectedCourse.courseCode}).`;
  bookingDialogParagraph.textContent = `Snart kommer du att få mer information via din e-post (${bookingUserEmail.value}).`;
};

bookingDialogCloseBtn.addEventListener("click", () => bookingDialog.close());
bookingForm.addEventListener("submit", handleBookingSubmit);
