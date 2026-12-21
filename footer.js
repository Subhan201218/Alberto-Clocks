document.querySelectorAll("[data-footer-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
