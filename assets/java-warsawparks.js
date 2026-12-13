document.addEventListener("DOMContentLoaded", function () {
  const hash = window.location.hash;
  if (hash) {
    const targetCard = document.querySelector(hash);
    if (targetCard) {
      const collapseEl = targetCard.querySelector(".collapse");
      if (collapseEl && typeof bootstrap !== "undefined") {
        new bootstrap.Collapse(collapseEl, { toggle: false }).show();
      }
    }
  }
});

document.querySelectorAll(".collapse").forEach(function (collapseEl) {
  const button = document.querySelector(`[data-bs-target="#${collapseEl.id}"]`);
  if (!button) return;

  collapseEl.addEventListener("show.bs.collapse", function () {
    button.textContent = "Show Less";
  });

  collapseEl.addEventListener("hide.bs.collapse", function () {
    button.textContent = "Explore Park";
  });
});