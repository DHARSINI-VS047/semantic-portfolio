
// Automatically update the copyright year
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Accessible contact form validation
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const status = document.getElementById("form-status");

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    status.textContent =
      "Thank you! Your form has been validated successfully. This is a demo form and no message has been sent.";

    contactForm.reset();
  });
}
