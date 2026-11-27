const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");
const cartCount = document.querySelector("#cart-count");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");

let itemCount = 0;

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = itemCount;
    button.classList.add("added");
    button.innerHTML = 'Added <span aria-hidden="true">✓</span>';
    button.setAttribute("aria-label", `${button.dataset.item} added to cart`);
  });
});

navToggle.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const guestName = document.querySelector("#name").value.trim();
  formStatus.textContent = `Thanks, ${guestName}! Your message is ready. We'll be in touch soon.`;
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
