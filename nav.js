// nav.js
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (!page) return;

  document
    .querySelectorAll(".nav a[data-page]")
    .forEach((link) => {
      if (link.dataset.page === page) {
        link.classList.add("is-active");
      }
    });
});
