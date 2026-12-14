/** Preserve icon and label children when interactive button state changes. */
window.MangaAdminUI = Object.freeze({
  setButtonLabel(button, text, iconName) {
    let label = button.querySelector('[data-button-label], [data-theme-label]');
    if (!label) {
      label = document.createElement('span');
      label.dataset.buttonLabel = '';
      [...button.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .forEach((node) => node.remove());
      button.append(label);
    }
    label.textContent = text;
    if (iconName) {
      const icon = button.querySelector('.bi');
      if (icon) icon.className = `bi bi-${iconName}`;
    }
  },
});
