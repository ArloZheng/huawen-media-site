const progress = document.querySelector(".progress");
const reveals = document.querySelectorAll(".reveal");
const filters = document.querySelectorAll("[data-filter]");
const cases = document.querySelectorAll("[data-type]");
const rows = document.querySelectorAll(".process-row");

function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
}

addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((item) => observer.observe(item));

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("is-active", item === button));
    cases.forEach((item) => item.classList.toggle("is-hidden", filter !== "all" && item.dataset.type !== filter));
  });
});

rows.forEach((row) => {
  row.addEventListener("click", () => {
    rows.forEach((item) => item.classList.toggle("is-open", item === row));
  });
});
