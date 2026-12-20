(function () {
  const STORAGE_KEY = 'fuzhan-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');

  function normalizeTheme(value) {
    if (value === 'eyecare' || value === 'dark') return 'eyecare';
    return 'light';
  }

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'eyecare' || saved === 'dark' || saved === 'light') {
        return normalizeTheme(saved);
      }
    } catch (e) {}
    return 'light';
  }

  function applyTheme(theme) {
    const normalized = normalizeTheme(theme);
    root.setAttribute('data-theme', normalized);
    if (!toggleBtn) return;
    const isEyeCare = normalized === 'eyecare';
    const icon = toggleBtn.querySelector('.theme-toggle-icon');
    const label = toggleBtn.querySelector('.theme-toggle-label');
    if (icon) icon.textContent = isEyeCare ? '☀️' : '🌿';
    if (label) label.textContent = isEyeCare ? '標準' : '護眼';
    toggleBtn.setAttribute('aria-pressed', String(isEyeCare));
    toggleBtn.setAttribute('aria-label', isEyeCare ? '切換為標準模式' : '切換為護眼模式');
    toggleBtn.setAttribute('title', isEyeCare ? '切換為標準模式' : '切換為護眼模式');
  }

  applyTheme(root.getAttribute('data-theme') || getPreferredTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'eyecare' ? 'eyecare' : 'light';
      const next = current === 'eyecare' ? 'light' : 'eyecare';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      applyTheme(next);
    });
  }
})();
