/** Client-side demonstration only: no form values are sent or stored. */
const formMessages = {
  invalid: 'Check the highlighted fields. No data has been processed.',
  auth: 'Simulation complete. No account was created, email sent, password changed, or sign-in session stored.',
  project: 'Validation passed. These project details are a simulation and are not saved.',
};

function setFormFeedback(form, message) {
  const feedback = form.querySelector('.feedback-region');
  feedback.textContent = message;
  feedback.className = 'feedback-region alert';
  return feedback;
}

function setPasswordVisibility(button, isVisible) {
  const passwordInput = document.getElementById(button.dataset.passwordToggle);
  passwordInput.type = isVisible ? 'text' : 'password';
  window.MangaAdminUI.setButtonLabel(
    button,
    isVisible ? 'Hide' : 'Show',
    isVisible ? 'eye-slash' : 'eye',
  );
  button.setAttribute('aria-pressed', String(isVisible));
  const fieldName = passwordInput.name === 'confirm' ? 'password confirmation' : 'password';
  button.setAttribute('aria-label', `${isVisible ? 'Hide' : 'Show'} ${fieldName}`);
}

function resetPasswordVisibility(form) {
  form
    .querySelectorAll('[data-password-toggle]')
    .forEach((button) => setPasswordVisibility(button, false));
}

function setupDemoForm(form) {
  const passwordInput = form.querySelector('[name="password"]');
  const confirmationInput = form.querySelector('[name="confirm"]');

  function validatePasswordMatch() {
    if (!passwordInput || !confirmationInput) return;
    const matches = passwordInput.value === confirmationInput.value;
    confirmationInput.setCustomValidity(matches ? '' : 'Passwords must match.');
  }

  passwordInput?.addEventListener('input', validatePasswordMatch);
  confirmationInput?.addEventListener('input', validatePasswordMatch);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    validatePasswordMatch();
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      setFormFeedback(form, formMessages.invalid);
      form.querySelector(':invalid')?.focus();
      return;
    }

    const message = form.dataset.demoForm === 'auth' ? formMessages.auth : formMessages.project;
    setFormFeedback(form, message).focus();
    form.reset();
    resetPasswordVisibility(form);
    form.classList.remove('was-validated');
  });
}

function setupPasswordToggles() {
  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    setPasswordVisibility(button, false);
    button.addEventListener('click', () => {
      const passwordInput = document.getElementById(button.dataset.passwordToggle);
      setPasswordVisibility(button, passwordInput.type === 'password');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-demo-form]').forEach(setupDemoForm);
  setupPasswordToggles();
});
