(function () {
  "use strict";

  var MOBILE_NAV_QUERY = "(max-width: 768px)";
  var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var navigationToggle = document.querySelector(".nav-toggle");
  var primaryNavigation = document.getElementById("primary-navigation");
  var navigationLinks = document.querySelectorAll(
    '.primary-navigation a, .site-title a, .hero__actions a, .site-footer a, .skip-link'
  );
  var filterButtons = document.querySelectorAll(".project-filter");
  var projectItems = document.querySelectorAll(".project-list > li");
  var filterStatus = document.getElementById("project-filter-status");
  var lightboxTriggers = document.querySelectorAll(".project-lightbox-trigger");
  var lightbox = document.getElementById("project-lightbox");
  var lightboxImage = document.getElementById("project-lightbox-image");
  var lightboxCaption = document.getElementById("project-lightbox-caption");
  var lightboxCloseButton = document.querySelector(".project-lightbox__close");
  var contactForm = document.getElementById("contact-form");
  var contactStatus = document.getElementById("contact-form-status");

  var lastLightboxTrigger = null;
  var formWasSubmitted = false;

  document.documentElement.classList.add("js");

  function prefersReducedMotion() {
    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  }

  function isMobileNavigation() {
    return window.matchMedia(MOBILE_NAV_QUERY).matches;
  }

  function setNavigationState(isOpen) {
    if (!navigationToggle || !primaryNavigation) {
      return;
    }

    primaryNavigation.classList.toggle("is-open", isOpen);
    navigationToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navigationToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  function closeNavigation() {
    setNavigationState(false);
  }

  function toggleNavigation() {
    var isOpen = navigationToggle.getAttribute("aria-expanded") === "true";
    setNavigationState(!isOpen);
  }

  function getHashTarget(hash) {
    if (!hash || hash === "#") {
      return null;
    }

    try {
      return document.querySelector(hash);
    } catch (error) {
      return null;
    }
  }

  function scrollToSection(target) {
    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  }

  function handleInPageNavigation(event) {
    var link = event.currentTarget;
    var hash = link.getAttribute("href");
    var target = getHashTarget(hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    closeNavigation();
    scrollToSection(target);

    if (history.pushState) {
      history.pushState(null, "", hash);
    } else {
      window.location.hash = hash;
    }

    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }

    target.focus({ preventScroll: true });
  }

  function initialiseNavigation() {
    if (!navigationToggle || !primaryNavigation) {
      return;
    }

    closeNavigation();

    navigationToggle.addEventListener("click", toggleNavigation);

    navigationLinks.forEach(function (link) {
      link.addEventListener("click", handleInPageNavigation);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navigationToggle.getAttribute("aria-expanded") === "true") {
        closeNavigation();
        navigationToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (!isMobileNavigation()) {
        closeNavigation();
      }
    });
  }

  function getFilterLabel(filterValue) {
    var labels = {
      all: "projects",
      dotnet: "C# / .NET projects",
      "android-app": "Android apps",
      "android-game": "Android games"
    };

    return labels[filterValue] || "matching projects";
  }

  function applyProjectFilter(filterValue) {
    var visibleCount = 0;

    projectItems.forEach(function (item) {
      var card = item.querySelector(".project-card");
      var category = card ? card.getAttribute("data-category") : "";
      var isMatch = filterValue === "all" || category === filterValue;

      item.classList.toggle("is-hidden", !isMatch);

      if (isMatch) {
        visibleCount += 1;
      }
    });

    filterButtons.forEach(function (button) {
      var isActive = button.getAttribute("data-filter") === filterValue;
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    if (filterStatus) {
      filterStatus.textContent =
        "Showing " + visibleCount + " " + getFilterLabel(filterValue) + ".";
    }
  }

  function initialiseProjectFilters() {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyProjectFilter(button.getAttribute("data-filter"));
      });
    });

    applyProjectFilter("all");
  }

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImage || !lightboxCaption) {
      return;
    }

    lastLightboxTrigger = trigger;
    lightboxImage.src = trigger.getAttribute("data-lightbox-src") || "";
    lightboxImage.alt = trigger.getAttribute("data-lightbox-alt") || "";
    lightboxCaption.textContent = trigger.getAttribute("data-lightbox-caption") || "";

    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }

    if (lightboxCloseButton) {
      lightboxCloseButton.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) {
      return;
    }

    if (typeof lightbox.close === "function" && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
      restoreLightboxFocus();
    }
  }

  function restoreLightboxFocus() {
    if (lastLightboxTrigger) {
      lastLightboxTrigger.focus();
    }
  }

  function initialiseLightbox() {
    if (!lightbox) {
      return;
    }

    lightboxTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(trigger);
      });
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox.addEventListener("close", restoreLightboxFocus);

    lightbox.addEventListener("cancel", function () {
      restoreLightboxFocus();
    });
  }

  function getFieldErrorElement(field) {
    return document.getElementById(field.id + "-error");
  }

  function getFieldValue(field) {
    return field.value.trim();
  }

  function validateField(field) {
    var value = getFieldValue(field);
    var fieldName = field.name;

    if (!value) {
      if (fieldName === "name") {
        return "Enter your name.";
      }
      if (fieldName === "email") {
        return "Enter your email address.";
      }
      if (fieldName === "subject") {
        return "Enter a subject.";
      }
      if (fieldName === "message") {
        return "Enter a message.";
      }
      return "This field is required.";
    }

    if (fieldName === "name" && value.length < 2) {
      return "Enter a name with at least 2 characters.";
    }

    if (fieldName === "email" && !EMAIL_PATTERN.test(value)) {
      return "Enter a valid email address.";
    }

    if (fieldName === "message" && value.length < 10) {
      return "Enter a message with at least 10 characters.";
    }

    return "";
  }

  function showFieldFeedback(field, errorMessage) {
    var errorElement = getFieldErrorElement(field);
    var isInvalid = Boolean(errorMessage);

    field.setAttribute("aria-invalid", isInvalid ? "true" : "false");

    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.hidden = !isInvalid;
    }
  }

  function clearFormStatus() {
    if (!contactStatus) {
      return;
    }

    contactStatus.textContent = "";
    contactStatus.classList.remove("is-error", "is-success");
  }

  function setFormStatus(message, type) {
    if (!contactStatus) {
      return;
    }

    contactStatus.textContent = message;
    contactStatus.classList.remove("is-error", "is-success");

    if (type) {
      contactStatus.classList.add(type);
    }
  }

  function validateForm() {
    var fields = contactForm.querySelectorAll("input, textarea");
    var firstInvalidField = null;
    var isValid = true;

    fields.forEach(function (field) {
      var errorMessage = validateField(field);
      showFieldFeedback(field, errorMessage);

      if (errorMessage) {
        isValid = false;
        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      }
    });

    contactForm.classList.toggle("is-invalid", !isValid);

    return {
      isValid: isValid,
      firstInvalidField: firstInvalidField
    };
  }

  function handleFieldValidation(event) {
    var field = event.currentTarget;
    var shouldValidate =
      formWasSubmitted ||
      field.getAttribute("aria-invalid") === "true" ||
      event.type === "blur";

    if (!shouldValidate) {
      return;
    }

    showFieldFeedback(field, validateField(field));
  }

  function handleFormSubmit(event) {
    var result;

    event.preventDefault();
    formWasSubmitted = true;
    result = validateForm();

    if (!result.isValid) {
      setFormStatus("Please correct the highlighted fields. Your message was not sent.", "is-error");
      if (result.firstInvalidField) {
        result.firstInvalidField.focus();
      }
      return;
    }

    setFormStatus(
      "This form is a client-side demonstration only. Your message was not sent because this website has no backend."
    );
  }

  function initialiseContactForm() {
    var fields;

    if (!contactForm) {
      return;
    }

    contactForm.noValidate = true;
    fields = contactForm.querySelectorAll("input, textarea");

    fields.forEach(function (field) {
      field.addEventListener("blur", handleFieldValidation);
      field.addEventListener("input", handleFieldValidation);
    });

    contactForm.addEventListener("submit", handleFormSubmit);
    contactForm.addEventListener("input", function () {
      if (contactStatus && contactStatus.textContent) {
        clearFormStatus();
      }
    });
  }

  initialiseNavigation();
  initialiseProjectFilters();
  initialiseLightbox();
  initialiseContactForm();
})();
