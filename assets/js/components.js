/** Shared notifications, snippet copying, and responsive navigation. */
function showToast(message) {
  const toastElement = document.getElementById('appToast');
  if (!toastElement) return;

  toastElement.querySelector('.toast-body').textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastElement).show();
}

function setupToastButtons() {
  document.querySelectorAll('[data-toast]').forEach((button) => {
    button.addEventListener('click', () => showToast(button.dataset.toast));
  });
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryField = document.createElement('textarea');
  temporaryField.value = text;
  temporaryField.className = 'clipboard-field';
  document.body.append(temporaryField);
  temporaryField.select();

  try {
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  } finally {
    temporaryField.remove();
  }
}

function setupSnippetCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const snippet = document.getElementById(button.dataset.copy);
      if (!snippet) return;

      try {
        await copyText(snippet.textContent);
        window.MangaAdminUI.setButtonLabel(button, 'Copied', 'check2');
        showToast('Snippet copied to the clipboard.');
        window.setTimeout(() => {
          window.MangaAdminUI.setButtonLabel(button, 'Copy snippet', 'clipboard');
        }, 2000);
      } catch {
        window.MangaAdminUI.setButtonLabel(button, 'Select the text to copy', 'exclamation-circle');
        showToast('Clipboard unavailable. Select the snippet and copy it manually.');
      } finally {
        button.focus();
      }
    });
  });
}

function setupSidebar() {
  const sidebar = document.getElementById('sidebar');
  const menuButton = document.querySelector('[aria-controls="sidebar"]');
  if (!sidebar || !menuButton) return;

  sidebar.addEventListener('show.bs.offcanvas', () => {
    menuButton.setAttribute('aria-expanded', 'true');
  });
  sidebar.addEventListener('hidden.bs.offcanvas', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
  });
}

function setupAlertRestore() {
  const alertContainer = document.getElementById('alertDemo');
  const initialAlert = alertContainer?.firstElementChild?.cloneNode(true);
  if (!initialAlert) return;

  document.querySelectorAll('[data-revive-alert]').forEach((button) => {
    button.addEventListener('click', () => {
      alertContainer.replaceChildren(initialAlert.cloneNode(true));
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupToastButtons();
  setupSnippetCopyButtons();
  setupSidebar();
  setupAlertRestore();
});
