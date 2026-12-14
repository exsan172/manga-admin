/** Apply the saved theme before styles load to avoid a theme flash. */
(() => {
  const storageKey = 'sumi-theme';
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // Storage may be unavailable when opening local files or in private mode.
  }

  document.documentElement.dataset.bsTheme = savedTheme === 'dark' ? 'dark' : 'light';

  function updateThemeButtons() {
    const isDark = document.documentElement.dataset.bsTheme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(isDark));
      window.SumiUI.setButtonLabel(
        button,
        isDark ? 'Light mode' : 'Dark mode',
        isDark ? 'sun' : 'moon-stars',
      );
      button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeButtons();
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.bsTheme = nextTheme;
        try {
          localStorage.setItem(storageKey, nextTheme);
        } catch {
          // Theme switching still works for the current page without storage.
        }
        updateThemeButtons();
      });
    });
  });
})();
