/** Client-side demonstration only: no form values are sent or stored. */
const formMessages = {
  invalid: 'Check the highlighted fields. No data has been processed.',
  auth: 'Simulation complete. No account was created, email sent, password changed, or sign-in session stored.',
  editor: 'Validation passed. These changes are a simulation and are not saved.',
};

function setFormFeedback(form, message) {
  const feedback = form.querySelector('.feedback-region');
  feedback.textContent = message;
  feedback.className = 'feedback-region alert';
  return feedback;
}

function resetPasswordVisibility(form) {
  form.querySelectorAll('[data-password-toggle]').forEach((button) => {
    document.getElementById(button.dataset.passwordToggle).type = 'password';
    button.textContent = 'Show';
    button.setAttribute('aria-pressed', 'false');
  });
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

    const message = form.dataset.demoForm === 'auth' ? formMessages.auth : formMessages.editor;
    setFormFeedback(form, message).focus();
    form.reset();
    resetPasswordVisibility(form);
    form.classList.remove('was-validated');
  });
}

function setupPasswordToggles() {
  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const passwordInput = document.getElementById(button.dataset.passwordToggle);
      const showPassword = passwordInput.type === 'password';
      passwordInput.type = showPassword ? 'text' : 'password';
      button.textContent = showPassword ? 'Hide' : 'Show';
      button.setAttribute('aria-pressed', String(showPassword));
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-demo-form]').forEach(setupDemoForm);
  setupPasswordToggles();
});
