(() => {
  const storageKey = 'pages-blog-color-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preferredTheme;
  let toggle;

  try {
    preferredTheme = window.localStorage.getItem(storageKey);
  } catch {
    // The current page can still switch themes when browser storage is unavailable.
  }

  function applyTheme() {
    const isDark = preferredTheme === 'dark' ||
      (preferredTheme !== 'light' && systemTheme.matches);
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    toggle?.setAttribute('aria-checked', String(isDark));
  }

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) {
      preferredTheme = event.newValue;
      applyTheme();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preferredTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();

      try {
        window.localStorage.setItem(storageKey, preferredTheme);
      } catch {
        // Keep the choice active for the current page.
      }
    });
  }, { once: true });
})();
