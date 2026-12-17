const bookingDialog = document.querySelector("#booking-dialog");
const bookingDialogCloseBtn = document.querySelector(
  "#booking-dialog-close-btn",
);
const bookingForm = document.querySelector("#booking-dialog form");
const bookingUserName = document.querySelector("#booking-user-name");
const bookingUserAdress = document.querySelector("#booking-user-adress");
const bookingUserEmail = document.querySelector("#booking-user-email");
const bookingUserPhone = document.querySelector("#booking-user-phone");

let selectedCourseBooking;

const handleBookingDialog = (course) => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  selectedCourseBooking = course;
  bookingUserName.value = currentUser.userName;
  bookingUserAdress.value = currentUser.userAdress;
  bookingUserEmail.value = currentUser.userEmail;
  bookingUserPhone.value = currentUser.userPhoneNumber;

  bookingDialog.showModal();
};

bookingDialogCloseBtn.addEventListener("click", () => bookingDialog.close());
