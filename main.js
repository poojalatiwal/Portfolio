const filters = document.querySelector(".filters");
const projects = [...document.querySelectorAll(".project")];
const filterStatus = document.querySelector("#filter-status");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected) return;

  const category = selected.dataset.filter;
  let visibleCount = 0;
  for (const project of projects) {
    const matches = category === "all" || project.dataset.category.split(" ").includes(category);
    project.hidden = !matches;
    if (matches) {
      project.classList.remove("reveal-pending");
      visibleCount += 1;
    }
  }

  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  filterStatus.textContent = `${visibleCount} projects shown`;
});

if ("IntersectionObserver" in window) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!motion.matches) {
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("reveal-pending");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0 });

    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal-ready", "reveal-pending");
      reveal.observe(element);
    }
  }
}
