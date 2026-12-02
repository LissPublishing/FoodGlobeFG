(() => {
  const key = 'fg-welcome-seen';
  try {
    if (localStorage.getItem(key)) return;
  } catch {
    return;
  }
  const root = document.documentElement;
  root.classList.add('first-launch');

  function dismiss() {
    root.classList.remove('first-launch');
    try {
      localStorage.setItem(key, '1');
    } catch {
      // The screen is already dismissed if storage is unavailable.
    }
    document.dispatchEvent(new Event('foodglobe-welcome-dismissed'));
  }

  const fallback = setTimeout(dismiss, 8000);
  document.addEventListener('DOMContentLoaded', () => {
    clearTimeout(fallback);
    if (root.classList.contains('first-launch')) setTimeout(dismiss, 3000);
  }, { once: true });
})();
