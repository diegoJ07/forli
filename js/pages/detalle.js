(function () {
  'use strict';

  var mainGrid  = document.getElementById('detail-main-grid');
  var breadcrumb = document.getElementById('detail-breadcrumb');

  if (!mainGrid) return;
  if (typeof PRODUCTS === 'undefined') {
    window.location.href = 'productos.html';
    return;
  }

  /* ── Division metadata ── */
  var DIV_META = {
    metalicos: {
      label: 'Gabinetes Met\u00e1licos',
      light: false,
      svg: '<svg width="120" height="120" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="10" y="8" width="44" height="48" rx="2"/><rect x="16" y="14" width="32" height="20" rx="1"/><circle cx="32" cy="44" r="3"/><line x1="28" y1="44" x2="36" y2="44"/></svg>'
    },
    plasticos: {
      label: 'Gabinetes Pl\u00e1sticos',
      light: true,
      svg: '<svg width="120" height="120" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="12" y="10" width="40" height="44" rx="4"/><rect x="18" y="16" width="28" height="16" rx="2"/><rect x="26" y="40" width="12" height="8" rx="1"/></svg>'
    },
    racks: {
      label: 'Racks y Armarios',
      light: false,
      svg: '<svg width="120" height="120" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="8" y="4" width="48" height="56" rx="2"/><line x1="8" y1="16" x2="56" y2="16"/><line x1="8" y1="28" x2="56" y2="28"/><line x1="8" y1="40" x2="56" y2="40"/><line x1="8" y1="52" x2="56" y2="52"/><rect x="14" y="19" width="36" height="6" rx="1" fill="var(--c-500)" opacity=".15"/></svg>'
    }
  };

  /* ── Read URL param ── */
  var params = new URLSearchParams(window.location.search);
  var code   = params.get('code');

  if (!code) {
    window.location.href = 'productos.html';
    return;
  }

  var product = null;
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].code === code) {
      product = PRODUCTS[i];
      break;
    }
  }

  if (!product) {
    window.location.href = 'productos.html';
    return;
  }

  var meta = DIV_META[product.div] || DIV_META.metalicos;
  /* ── Image helper ── */
  function prodImg(src, alt) {
    return '<img src="' + src + '" alt="' + alt + '" ' +
      'style="max-width:100%;max-height:300px;width:auto;height:auto;object-fit:contain;display:block;" ' +
      'loading="lazy">';
  }

  var visual = (product.image ? prodImg(product.image, product.name) : null) || product.svg || meta.svg;

  /* ── Update page title and breadcrumb ── */
  document.title = product.name + ' \u2013 FORLI';

  if (breadcrumb) {
    breadcrumb.textContent = product.name;
  }

  /* ── Build specs HTML ── */
  var specsHtml = product.specs.map(function (s) {
    return (
      '<div class="detail-spec">' +
        '<div class="detail-spec-k">' + s.k + '</div>' +
        '<div class="detail-spec-v">' + s.v + '</div>' +
      '</div>'
    );
  }).join('');

  /* ── SVG icons for buttons ── */
  var icoDownload = (
    '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' +
    '</svg>'
  );

  var icoCopy = (
    '<svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>' +
    '</svg>'
  );

  /* ── Build detail grid HTML ── */
  var html = (
    '<div class="detail-img-wrap">' +
      visual +
    '</div>' +

    '<div>' +
      '<div class="detail-division-lbl">' + meta.label + '</div>' +
      '<h1 class="detail-name">' + product.name + '</h1>' +

      '<div class="code-row">' +
        '<span class="code-pill">' + product.code + '</span>' +
        '<button class="btn-copy" id="btn-copy-code" data-code="' + product.code + '">' +
          icoCopy + ' Copiar c\u00f3digo' +
        '</button>' +
      '</div>' +

      '<span class="badge badge-' + product.sc + '">' + product.sl + '</span>' +
      '<p class="detail-full-desc">' + product.full + '</p>' +

      '<div class="detail-specs-grid">' + specsHtml + '</div>' +

      '<div class="detail-actions">' +
        '<button class="btn-pry">' + icoDownload + ' Descargar Ficha PDF</button>' +
        '<a href="contacto.html" class="btn-border">Consultar Precio</a>' +
      '</div>' +
    '</div>'
  );

  mainGrid.innerHTML = html;

  /* ── Copy code behavior ── */
  var copyBtn = document.getElementById('btn-copy-code');
  if (!copyBtn) return;

  var originalHtml = copyBtn.innerHTML;

  copyBtn.addEventListener('click', function () {
    if (copyBtn.disabled) return;
    var codeText = copyBtn.dataset.code;

    function onCopied() {
      copyBtn.disabled = true;
      copyBtn.textContent = '\u00a1Copiado!';
      setTimeout(function () {
        copyBtn.innerHTML = originalHtml;
        copyBtn.disabled = false;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(codeText).then(onCopied).catch(function () {
        fallbackCopy(codeText, onCopied);
      });
    } else {
      fallbackCopy(codeText, onCopied);
    }
  });

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity  = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* silent */ }
    document.body.removeChild(ta);
    if (cb) cb();
  }

}());
