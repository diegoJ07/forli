(function () {
  'use strict';

  var header    = document.getElementById('site-header');
  var hamburger = document.getElementById('hamburger-btn');
  var mobileMenu = document.getElementById('mobile-menu');

  if (!header) return;

  /* ── Scroll state ── */
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Mobile menu toggle ── */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    /* Close menu when a mobile nav link is clicked */
    var mobLinks = mobileMenu.querySelectorAll('.mob-nav-btn');
    mobLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── Active nav state ── */
  function setActiveNav() {
    var path = window.location.pathname;
    var navBtns = document.querySelectorAll('.nav-btn[data-page]');

    navBtns.forEach(function (btn) {
      btn.classList.remove('active');
      btn.removeAttribute('aria-current');
      var page = btn.dataset.page;

      var isActive =
        (page === 'home'      && (path === '/' || path.endsWith('/') || path.includes('index.html'))) ||
        (page === 'products'  && (path.includes('productos.html') || path.includes('detalle.html'))) ||
        (page === 'downloads' && path.includes('descargas.html')) ||
        (page === 'about'     && path.includes('nosotros.html')) ||
        (page === 'contact'   && path.includes('contacto.html')) ||
        (page === 'client'    && path.includes('clientes.html'));

      if (isActive) {
        btn.classList.add('active');
        btn.setAttribute('aria-current', 'page');
      }
    });
  }

  setActiveNav();

}());
