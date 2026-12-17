const bookingDialog = document.querySelector("#booking-dialog");
const bookingDialogCloseBtn = document.querySelector(
  "#booking-dialog-close-btn",
);
const bookingDialogTitle = document.querySelector("#booking-dialog h4");
const bookingDialogParagraph = document.querySelector("#booking-dialog p");
const bookingForm = document.querySelector("#booking-dialog form");
const bookingUserName = document.querySelector("#booking-user-name");
const bookingUserAdress = document.querySelector("#booking-user-adress");
const bookingUserEmail = document.querySelector("#booking-user-email");
const bookingUserPhone = document.querySelector("#booking-user-phone");

let userSelectedCourse;

const handleBookingDialog = (course) => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  userSelectedCourse = course;
  bookingUserName.value = currentUser.userName;
  bookingUserAdress.value = currentUser.userAdress;
  bookingUserEmail.value = currentUser.userEmail;
  bookingUserPhone.value = currentUser.userPhoneNumber;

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
    bookingDialogParagraph.textContent = `Se "Mina kurser" för mer infomration.`;
    return;
  }

  const newUserBooking = {
    userId: currentUser.userId,
    courseCode: selectedCourseBooking.courseCode,
    courseTitle: selectedCourseBooking.courseTitle,
    bookingUserName: bookingUserName.value,
    bookingUserAdress: bookingUserAdress.value,
    bookingUserEmail: bookingUserEmail.value,
    bookingUserPhone: bookingUserPhone.value,
  };

  userObject.userCourses.push(selectedCourseBooking.courseId);
  localStorage.setItem("users", JSON.stringify(allUsers));
  writeToStorage(newUserBooking, "bookings");

  bookingForm.style.display = "none";
  bookingDialogTitle.textContent = `Tack för din bokning av kursen ${selectedCourseBooking.courseTitle} (${selectedCourseBooking.courseCode})!`;
  bookingDialogParagraph.textContent = `Du är nu bokad och kommer få mer information via din e-post ${bookingUserEmail.value}.`;
};

bookingDialogCloseBtn.addEventListener("click", () => bookingDialog.close());
bookingForm.addEventListener("submit", handleBookingSubmit);
