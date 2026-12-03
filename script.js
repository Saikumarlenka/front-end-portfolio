const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".project-card");
const projectStatus = document.getElementById("project-status");

function filterProjects(category) {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const isVisible = category === "all" || card.dataset.category === category;
    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });

  projectStatus.textContent = `Showing ${visibleCount} ${
    visibleCount === 1 ? "project" : "projects"
  }.`;
}

document.querySelector(".project-filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (button) {
    filterProjects(button.dataset.filter);
  }
});

filterProjects("all");

const navigationMenu = document.querySelector(".nav-menu");
navigationMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    navigationMenu.open = false;
  });
});

const previewDialog = document.getElementById("project-lightbox");
const previewTitle = document.getElementById("lightbox-title");
const previewDescription = document.getElementById("lightbox-description");
const previewArtwork = previewDialog.querySelector(".project-preview-large");
let activePreviewButton;

document.querySelectorAll("[data-project-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = button.closest(".project-card");
    previewTitle.textContent = project.querySelector("h3").textContent;
    previewDescription.textContent = project.querySelector(".project-summary").textContent.trim();
    previewArtwork.textContent = button.textContent.trim();
    activePreviewButton = button;
    previewDialog.showModal();
  });
});

previewDialog.querySelector(".lightbox-close").addEventListener("click", () => {
  previewDialog.close();
});

previewDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    previewDialog.close();
  }
});

previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) {
    previewDialog.close();
  }
});

previewDialog.addEventListener("close", () => {
  if (activePreviewButton) {
    activePreviewButton.focus();
    activePreviewButton = null;
  }
});

const contactForm = document.querySelector("#contact form");
const contactFeedback = document.getElementById("contact-feedback");
const contactFields = [
  {
    input: document.getElementById("contact-name"),
    error: document.getElementById("contact-name-error"),
    emptyMessage: "Please enter your name.",
  },
  {
    input: document.getElementById("contact-email"),
    error: document.getElementById("contact-email-error"),
    emptyMessage: "Please enter your email address.",
  },
  {
    input: document.getElementById("contact-message"),
    error: document.getElementById("contact-message-error"),
    emptyMessage: "Please enter a message.",
  },
];

function getFieldError(field) {
  if (!field.input.value.trim()) {
    return field.emptyMessage;
  }
  if (field.input.type === "email" && !field.input.validity.valid) {
    return "Enter a valid email address.";
  }
  return "";
}

function validateField(field) {
  const message = getFieldError(field);
  field.error.textContent = message;
  field.error.hidden = !message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

contactForm.addEventListener("input", (event) => {
  const field = contactFields.find((item) => item.input === event.target);
  if (!field) {
    return;
  }

  validateField(field);
  const allFieldsValid = contactFields.every((item) => !getFieldError(item));
  contactFeedback.textContent = allFieldsValid ? "All fields look good." : "";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalidFields = contactFields.filter((field) => !validateField(field));
  if (invalidFields.length > 0) {
    contactFeedback.textContent = "Please correct the highlighted fields.";
    invalidFields[0].input.focus();
    return;
  }

  contactFeedback.textContent =
    "Your message is valid, but this demo is not connected to a delivery service.";
});
