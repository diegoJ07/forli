(function () {
  'use strict';

  var submitBtn     = document.getElementById('contact-submit-btn');
  var successPanel  = document.getElementById('contact-success');

  if (!submitBtn) return;

  /* ── Field config ── */
  var fields = [
    {
      inputId:  'cf-name',
      errorId:  'cf-name-err',
      validate: function (v) { return v.trim().length >= 2; }
    },
    {
      inputId:  'cf-email',
      errorId:  'cf-email-err',
      validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
    },
    {
      inputId:  'cf-subject',
      errorId:  'cf-subject-err',
      validate: function (v) { return v.trim() !== ''; }
    },
    {
      inputId:  'cf-message',
      errorId:  'cf-message-err',
      validate: function (v) { return v.trim().length >= 10; }
    }
  ];

  /* ── Helpers ── */
  function getEl(id) {
    return document.getElementById(id);
  }

  function setError(field, hasError) {
    var input = getEl(field.inputId);
    var error = getEl(field.errorId);
    if (input) input.classList.toggle('has-error', hasError);
    if (error) error.classList.toggle('show', hasError);
  }

  function clearError(field) {
    setError(field, false);
  }

  /* ── Live error clearing ── */
  fields.forEach(function (field) {
    var input = getEl(field.inputId);
    if (!input) return;
    input.addEventListener('input', function () { clearError(field); });
    input.addEventListener('change', function () { clearError(field); });
  });

  /* ── Validate all ── */
  function validateAll() {
    var valid = true;
    fields.forEach(function (field) {
      var input = getEl(field.inputId);
      var value = input ? (input.value || '') : '';
      var ok    = field.validate(value);
      setError(field, !ok);
      if (!ok) valid = false;
    });
    return valid;
  }

  /* ── Submit ── */
  submitBtn.addEventListener('click', function () {
    if (!validateAll()) return;

    /* Success state */
    if (successPanel) {
      successPanel.classList.add('show');
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    /* Reset form fields */
    fields.forEach(function (field) {
      var input = getEl(field.inputId);
      if (input) input.value = '';
    });

    /* Disable button briefly to prevent double submit */
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviado';
    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">' +
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>' +
        '</svg> Enviar Mensaje';
    }, 3000);
  });

}());
