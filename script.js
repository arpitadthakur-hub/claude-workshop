// Smooth-scroll for in-page nav links (enhances native CSS smooth scroll
// and accounts for the fixed header offset).
const HEADER_OFFSET = 70;

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Fade-in sections as they scroll into view.
const revealItems = document.querySelectorAll('.section');
revealItems.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((el) => observer.observe(el));
} else {
  // Fallback: just show everything.
  revealItems.forEach((el) => el.classList.add('visible'));
}
