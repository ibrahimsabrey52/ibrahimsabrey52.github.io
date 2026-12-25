// Reveal sections as they come into view.
const targets = document.querySelectorAll('.card, .timeline li, .split > *, .contact h2, .contact p');
targets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
);

targets.forEach((el) => io.observe(el));

// Keep the year honest in the footer.
const year = new Date().getFullYear();
document.querySelectorAll('footer .mono').forEach((el) => {
  el.textContent = el.textContent.replace(/\b2026\b/, year);
});
