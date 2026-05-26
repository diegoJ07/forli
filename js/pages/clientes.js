(function () {
  'use strict';

  var submitBtn = document.getElementById('login-submit-btn');
  var emailInput    = document.getElementById('login-email');
  var passwordInput = document.getElementById('login-password');
  var emailError    = document.getElementById('login-email-err');
  var passwordError = document.getElementById('login-password-err');

  if (!submitBtn) return;

  /* ── Helpers ── */
  function setFieldError(input, errorEl, hasError) {
    if (input)   input.classList.toggle('has-error', hasError);
    if (errorEl) errorEl.classList.toggle('show', hasError);
  }

  function clearFieldError(input, errorEl) {
    setFieldError(input, errorEl, false);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  /* ── Live error clearing ── */
  if (emailInput) {
    emailInput.addEventListener('input', function () {
      clearFieldError(emailInput, emailError);
    });
  }

  if (passwordInput) {
    passwordInput.addEventListener('input', function () {
      clearFieldError(passwordInput, passwordError);
    });
  }

  /* ── Submit ── */
  submitBtn.addEventListener('click', function () {
    var emailVal    = emailInput    ? emailInput.value    : '';
    var passwordVal = passwordInput ? passwordInput.value : '';
    var valid       = true;

    var emailOk = isValidEmail(emailVal);
    setFieldError(emailInput, emailError, !emailOk);
    if (!emailOk) valid = false;

    var passwordOk = passwordVal.trim().length >= 6;
    setFieldError(passwordInput, passwordError, !passwordOk);
    if (!passwordOk) valid = false;

    if (!valid) return;

    /* Placeholder: replace with real auth integration */
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Verificando...';

    setTimeout(function () {
      submitBtn.disabled    = false;
      submitBtn.textContent = 'Ingresar';
      /* Production: redirect to authenticated portal */
    }, 1500);
  });

  /* ── Allow submit on Enter key ── */
  [emailInput, passwordInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') submitBtn.click();
    });
  });

}());
