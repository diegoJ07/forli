(function () {
  'use strict';

  var langBtns = document.querySelectorAll('.lang-btn');

  if (!langBtns.length) return;

  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      langBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
    });
  });

}());
