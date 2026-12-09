document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initBillingToggle();
  initFaqAccordion();
  initContactForm();
  updateCopyrightYear();
});

function initMobileNav() {
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!toggleBtn || !mobileNav) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileNav.hidden = !isOpen;
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initBillingToggle() {
  const buttons = document.querySelectorAll(".toggle-btn[data-billing]");
  const amounts = document.querySelectorAll(".price-amount[data-monthly]");
  if (!buttons.length || !amounts.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;

      buttons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      amounts.forEach((amount) => {
        const nextPrice = amount.dataset[mode];
        if (nextPrice) {
          amount.textContent = nextPrice;
        }
      });
    });
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item, index) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!button || !answer) return;

    const answerId = `faq-answer-${index + 1}`;
    answer.id = answerId;
    button.setAttribute("aria-controls", answerId);

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      answer.hidden = isExpanded;
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    status.className = "form-status";

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email, and a short message.";
      status.classList.add("is-error");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      status.textContent = "Please enter a valid work email address.";
      status.classList.add("is-error");
      form.elements.email.focus();
      return;
    }

    // Replace this simulated confirmation with a fetch() POST to your form backend (e.g., Formspree or API endpoint).
    status.textContent = `Thanks, ${name}! Your inquiry has been received—we'll reply to ${email} within one business day.`;
    status.classList.add("is-success");
    form.reset();
  });
}

function updateCopyrightYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
