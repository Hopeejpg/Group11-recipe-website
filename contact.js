// Member 3: simple contact form validation
// This checks the form in the browser. It does not send the message to a server.

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  // If this script is loaded on a page without the contact form, stop here.
  if (!form) return;

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const statusMessage = document.getElementById("form-status");

  function showError(input, message) {
    const errorElement = document.getElementById(input.id + "-error");
    errorElement.textContent = message;
    input.classList.toggle("input-error", message !== "");
    input.setAttribute("aria-invalid", message !== "true" ? "true" : "false");
  }

  function clearError(input) {
    const errorElement = document.getElementById(input.id + "-error");
    errorElement.textContent = "";
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
  }

  form.addEventListener("submit", function (event) {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    let formIsValid = true;
    statusMessage.textContent = "";
    statusMessage.className = "form-status";

    // Check the name.
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Please enter your full name.");
      formIsValid = false;
    } else {
      clearError(nameInput);
    }

    // Check that the email looks like a valid email address.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Please enter your email address.");
      formIsValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      formIsValid = false;
    } else {
      clearError(emailInput);
    }

    // Check the subject.
    if (subjectInput.value.trim() === "") {
      showError(subjectInput, "Please enter a subject.");
      formIsValid = false;
    } else {
      clearError(subjectInput);
    }

    // Check the message.
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Please enter a message of at least 10 characters.");
      formIsValid = false;
    } else {
      clearError(messageInput);
    }

    if (formIsValid) {
      statusMessage.textContent =
        "The form passed validation. This demonstration does not send the message.";
      statusMessage.classList.add("success");
      form.reset();
    } else {
      statusMessage.textContent = "Please correct the highlighted fields.";
      statusMessage.classList.add("failure");
    }
  });

  // Remove an error message when the user starts correcting that field.
  [nameInput, emailInput, subjectInput, messageInput].forEach(function (input) {
    input.addEventListener("input", function () {
      clearError(input);
    });
  });
});
