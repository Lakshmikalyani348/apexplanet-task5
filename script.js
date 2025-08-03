// Script to handle contact form submission
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Get form values
      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const subject = form.querySelector("#subject").value.trim();
      const message = form.querySelector("#message").value.trim();

      // Simple validation
      if (!name || !email || !subject || !message) {
        alert("Please fill in all the fields.");
        return;
      }

      // You can add more advanced validation here if needed

      // Show success message
      alert("Thank you for contacting us, " + name + "! We will get back to you soon.");

      // Clear the form
      form.reset();
    });
  }
});

