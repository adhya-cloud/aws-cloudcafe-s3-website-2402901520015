document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");
  window.setTimeout(() => loader?.classList.add("done"), 350);

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  const closeNavigation = () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    navigation?.classList.remove("open");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation?.classList.toggle("open", !isOpen);
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNavigation));

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("in-view"));
  }

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".menu-card");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
  }));

  const toast = document.querySelector(".toast");
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  };

  document.querySelectorAll(".add-item").forEach(button => button.addEventListener("click", () => {
    showToast(`${button.dataset.name || "Item"} added to your café list · ₹${button.dataset.price || "0"}`);
  }));

  document.querySelector(".newsletter-form")?.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.querySelector("#email");
    if (email?.checkValidity()) {
      showToast("Thanks! This demo does not save email addresses yet.");
      event.currentTarget.reset();
    }
  });

  const backTop = document.querySelector(".back-top");
  const updateBackTop = () => backTop?.classList.toggle("visible", window.scrollY > 600);
  window.addEventListener("scroll", updateBackTop, { passive: true });
  updateBackTop();
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
