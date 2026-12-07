
"use strict";

/*
  CYNBIT WEBSITE IMPROVEMENT
  Interactive Contact Form Prototype

  Note:
  This is a frontend-only demonstration.
  No user information is sent to a server.
*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const service = document.getElementById("service");
  const message = document.getElementById("message");
  const consent = document.getElementById("consent");
  const counter = document.getElementById("messageCounter");
  const formStatus = document.getElementById("formStatus");

  if (!form) return;

  const fields = [fullName, email, phone, service, message];

  const errorIds = {
    fullName: "nameError",
    email: "emailError",
    phone: "phoneError",
    service: "serviceError",
    message: "messageError",
    consent: "consentError"
  };

  // Display an error for an invalid field.
  function showError(field, errorText) {
    const errorElement = document.getElementById(
      errorIds[field.id]
    );

    if (errorElement) {
      errorElement.textContent = errorText;
    }

    field.classList.add("input-error");
    field.classList.remove("input-success");
    field.setAttribute("aria-invalid", "true");
  }

  // Clear an error and optionally mark the field valid.
  function clearError(field, markValid = true) {
    const errorElement = document.getElementById(
      errorIds[field.id]
    );

    if (errorElement) {
      errorElement.textContent = "";
    }

    field.classList.remove("input-error");
    field.classList.toggle("input-success", markValid);
    field.removeAttribute("aria-invalid");
  }

  // Validate a single input.
  function validateField(field) {
    const value = field.value.trim();

    switch (field.id) {
      case "fullName":
        if (value.length < 2) {
          showError(
            field,
            "Please enter at least 2 characters."
          );
          return false;
        }

        if (value.length > 80) {
          showError(field, "Name is too long.");
          return false;
        }
        break;

      case "email": {
        const emailPattern =
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value) ||
            !field.validity.valid) {
          showError(
            field,
            "Enter a valid email address."
          );
          return false;
        }
        break;
      }

      case "phone": {
        // Optional: accepts 10-15 digits,
        // with spaces, hyphens or a leading +.
        if (value !== "") {
          const digits = value.replace(/\D/g, "");
          const phonePattern = /^\+?[\d\s-]+$/;

          if (!phonePattern.test(value) ||
              digits.length < 10 ||
              digits.length > 15) {
            showError(
              field,
              "Enter a valid phone number (10-15 digits)."
            );
            return false;
          }
        }
        break;
      }

      case "service":
        if (value === "") {
          showError(
            field,
            "Please select a service."
          );
          return false;
        }
        break;

      case "message":
        if (value.length < 20) {
          showError(
            field,
            "Please write at least 20 characters."
          );
          return false;
        }

        if (value.length > 1000) {
          showError(
            field,
            "Maximum 1000 characters allowed."
          );
          return false;
        }
        break;
    }

    // Don't mark an empty optional phone field as valid.
    clearError(
      field,
      !(field.id === "phone" && value === "")
    );

    return true;
  }

  // Validate the consent checkbox.
  function validateConsent() {
    const errorElement = document.getElementById(
      "consentError"
    );

    if (!consent.checked) {
      errorElement.textContent =
        "Please agree before continuing.";

      consent.setAttribute("aria-invalid", "true");
      return false;
    }

    errorElement.textContent = "";
    consent.removeAttribute("aria-invalid");
    return true;
  }

  // Live character counter.
  function updateCounter() {
    const length = message.value.length;
    const maximum = message.maxLength;

    counter.textContent =
      `${length} / ${maximum} characters`;

    counter.classList.toggle(
      "limit-warning",
      length >= maximum
    );
  }

  // Remove old form status when editing.
  function clearFormStatus() {
    formStatus.textContent = "";
    formStatus.className = "form-status";
  }

  // Real-time field validation.
  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      validateField(field);
    });

    const eventName =
      field.tagName === "SELECT" ? "change" : "input";

    field.addEventListener(eventName, () => {
      clearFormStatus();

      // Revalidate after an error is shown.
      if (field.classList.contains("input-error")) {
        validateField(field);
      }

      if (field.id === "message") {
        updateCounter();
      }
    });
  });

  consent.addEventListener("change", () => {
    validateConsent();
    clearFormStatus();
  });

  // Handle form submission.
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearFormStatus();

    let isValid = true;
    let firstInvalidField = null;

    fields.forEach((field) => {
      if (!validateField(field)) {
        isValid = false;

        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      }
    });

    if (!validateConsent()) {
      isValid = false;

      if (!firstInvalidField) {
        firstInvalidField = consent;
      }
    }

    if (!isValid) {
      formStatus.textContent =
        "Please correct the highlighted fields " +
        "and try again.";

      formStatus.classList.add("error");

      if (firstInvalidField) {
        firstInvalidField.focus();
      }

      return;
    }

    // Demo-only success. No network request is made.
    formStatus.textContent =
      "Validation successful! Your project inquiry " +
      "is ready. This is a demonstration only; " +
      "no information has been submitted.";

    formStatus.classList.add("success");

    // Keep entered data visible for review.
    formStatus.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });

  // Initialize the character counter.
  updateCounter();
});
