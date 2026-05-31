// Dark / light theme toggle.
// The initial theme is applied by a small inline script in <head> (before
// first paint); here we sync the button and handle clicks. Dark is the default.
const themeToggle = document.querySelector('#theme-toggle');

function applyThemeUi(theme) {
  const isLight = theme === 'light';
  if (themeToggle) {
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    themeToggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark mode' : 'Switch to light mode'
    );
  }
}

// Reflect the theme that the inline head script already applied.
applyThemeUi(document.documentElement.getAttribute('data-theme'));

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    applyThemeUi(next);
  });
}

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
