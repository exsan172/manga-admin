/** Restore the current preference, migrating the previous product key once. */
(() => {
  const storageKey = 'manga-admin-theme';
  const legacyStorageKey = 'sumi-theme';
  const isTheme = (value) => value === 'light' || value === 'dark';
  let savedTheme = 'light';

  try {
    const currentPreference = localStorage.getItem(storageKey);
    if (isTheme(currentPreference)) {
      savedTheme = currentPreference;
    } else {
      const previousPreference = localStorage.getItem(legacyStorageKey);
      if (isTheme(previousPreference)) {
        savedTheme = previousPreference;
        localStorage.setItem(storageKey, savedTheme);
        localStorage.removeItem(legacyStorageKey);
      }
    }
  } catch {
    // The chosen theme still applies if browser storage is unavailable or read-only.
  }

  document.documentElement.dataset.bsTheme = savedTheme;

  function updateThemeButtons() {
    const isDark = document.documentElement.dataset.bsTheme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(isDark));
      window.MangaAdminUI.setButtonLabel(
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
