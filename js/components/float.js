(function () {
  'use strict';

  var btn    = document.getElementById('float-main-btn');
  var panel  = document.getElementById('float-actions');

  if (!btn || !panel) return;

  btn.addEventListener('click', function () {
    var isOpen = panel.classList.toggle('open');
    btn.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    panel.setAttribute('aria-hidden',  isOpen ? 'false' : 'true');
  });

  /* Close panel when clicking outside */
  document.addEventListener('click', function (e) {
    if (!btn.contains(e.target) && !panel.contains(e.target)) {
      panel.classList.remove('open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      panel.setAttribute('aria-hidden',  'true');
    }
  });

}());
