const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formMessage.textContent =
    "Ďakujeme, vaša rezervácia bola odoslaná. Čoskoro sa vám ozveme.";

  bookingForm.reset();
});