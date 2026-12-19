(function () {
  const STORAGE_KEY = 'fuzhan-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (!toggleBtn) return;
    const isDark = theme === 'dark';
    const icon = toggleBtn.querySelector('.theme-toggle-icon');
    const label = toggleBtn.querySelector('.theme-toggle-label');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? '白天' : '夜晚';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? '切換為白天模式' : '切換為夜晚模式');
    toggleBtn.setAttribute('title', isDark ? '切換為白天模式' : '切換為夜晚模式');
  }

  applyTheme(root.getAttribute('data-theme') || getPreferredTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      applyTheme(next);
    });
  }

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = function (event) {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch (e) {}
      applyTheme(event.matches ? 'dark' : 'light');
    };
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleChange);
    }
  }
})();
