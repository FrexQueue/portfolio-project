// Tautan tetap berfungsi tanpa JavaScript.
document.querySelectorAll('.hero-texture span').forEach((line) => {
  const direction = Math.random() < 0.5 ? 'left' : 'right';
  const duration = 24 + Math.random() * 24;
  const delay = -Math.random() * duration;

  line.classList.add(`drift-${direction}`);
  line.style.setProperty('--hero-duration', `${duration.toFixed(1)}s`);
  line.style.setProperty('--hero-delay', `${delay.toFixed(1)}s`);
});

document.querySelectorAll('.back-top').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.navigation a')?.focus({ preventScroll: true });
  });
});
