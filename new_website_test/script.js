(() => {
  "use strict";
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-navigation");
  const setMenu = (open, returnFocus = false) => {
    if (!button || !nav) return;
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".sr-only").textContent = open ? "Close navigation menu" : "Open navigation menu";
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    document.documentElement.classList.toggle("menu-open", open);
    if (open) {
      requestAnimationFrame(() => nav.querySelector("a")?.focus());
    } else if (returnFocus) {
      button.focus();
    }
  };
  button?.addEventListener("click", () => setMenu(button.getAttribute("aria-expanded") !== "true"));
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button?.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  document.addEventListener("click", (event) => {
    if (button?.getAttribute("aria-expanded") !== "true") return;
    if (!nav?.contains(event.target) && !button.contains(event.target)) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 68rem)").matches) setMenu(false);
  });

  document.querySelectorAll(".faq-item button").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      const answer = document.getElementById(trigger.getAttribute("aria-controls"));
      trigger.setAttribute("aria-expanded", String(open));
      if (answer) answer.hidden = !open;
    });
  });

  const form = document.querySelector("#enquiry-form");
  const contactMethod = document.querySelector("#contact-method");
  const submitButton = form?.querySelector('button[type="submit"]');
  const fields = form ? [...form.querySelectorAll("input, select, textarea")] : [];
  const errorFor = (field) => {
    if (field.validity.valueMissing) {
      if (field.type === "checkbox") return "Please confirm you understand how the form works.";
      if (field.tagName === "SELECT") return "Please choose an enquiry type.";
      return "This field is required.";
    }
    if (field.validity.typeMismatch) return "Please enter a valid email address.";
    return "Please check this field.";
  };
  const validate = (field) => {
    const valid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!valid));
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = valid ? "" : errorFor(field);
    return valid;
  };
  fields.forEach((field) => {
    field.addEventListener("blur", () => validate(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validate(field);
    });
  });
  const updateSubmitLabel = () => {
    if (submitButton && contactMethod) submitButton.textContent = `Continue with ${contactMethod.value} →`;
  };
  contactMethod?.addEventListener("change", updateSubmitLabel);
  updateSubmitLabel();
  document.querySelectorAll(".bulk-order-link").forEach((link) => link.addEventListener("click", () => {
    const type = document.querySelector("#enquiry-type");
    const message = document.querySelector("#message");
    if (type) type.value = "Bulk order";
    if (message && !message.value.trim()) message.value = "Requested items:\nEstimated quantity:\nPreferred pickup date and time:\nAdditional notes:";
  }));
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    const status = document.querySelector("#form-status");
    if (invalid.length) {
      if (status) status.textContent = "Please correct the highlighted fields.";
      invalid[0].focus();
      return;
    }
    const data = new FormData(form);
    const body = ["Hello Cà Phê!", "", `Name: ${data.get("name")}`, `Email: ${data.get("email") || "Not provided"}`, `Phone: ${data.get("phone") || "Not provided"}`, `Enquiry type: ${data.get("enquiryType")}`, `Preferred date: ${data.get("preferredDate") || "Not provided"}`, "", "Message:", data.get("message")].join("\n");
    if (data.get("contactMethod") === "Email") {
      if (status) status.textContent = "Opening your email application with the message ready to review.";
      window.location.href = `mailto:lamaria.caphe88@gmail.com?subject=${encodeURIComponent(`Cà Phê website enquiry — ${data.get("enquiryType")}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    if (status) status.textContent = "Opening WhatsApp with the message ready to review.";
    window.location.href = `https://wa.me/639059286617?text=${encodeURIComponent(body)}`;
  });
  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
