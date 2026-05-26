(function () {
  'use strict';

  var container  = document.getElementById('products-container');
  var searchInput = document.getElementById('products-search');
  var filterBtns  = document.querySelectorAll('.f-btn');

  if (!container) return;
  if (typeof PRODUCTS === 'undefined' || !PRODUCTS.length) {
    container.innerHTML = '<div class="products-empty"><p>No se pudo cargar el catálogo. Por favor recargue la página.</p></div>';
    return;
  }

  var currentFilter = 'all';

  /* ── Division metadata ── */
  var DIV_META = {
    metalicos: {
      label: 'Gabinetes Metálicos',
      light: false,
      svg: '<svg width="96" height="96" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="10" y="8" width="44" height="48" rx="2"/><rect x="16" y="14" width="32" height="20" rx="1"/><circle cx="32" cy="44" r="3"/><line x1="28" y1="44" x2="36" y2="44"/></svg>'
    },
    plasticos: {
      label: 'Gabinetes Plásticos',
      light: true,
      svg: '<svg width="96" height="96" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="12" y="10" width="40" height="44" rx="4"/><rect x="18" y="16" width="28" height="16" rx="2"/><rect x="26" y="40" width="12" height="8" rx="1"/></svg>'
    },
    racks: {
      label: 'Racks y Armarios',
      light: false,
      svg: '<svg width="96" height="96" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="8" y="4" width="48" height="56" rx="2"/><line x1="8" y1="16" x2="56" y2="16"/><line x1="8" y1="28" x2="56" y2="28"/><line x1="8" y1="40" x2="56" y2="40"/><line x1="8" y1="52" x2="56" y2="52"/><rect x="14" y="19" width="36" height="6" rx="1" fill="var(--c-500)" opacity=".15"/></svg>'
    },
    especiales: {
      label: 'Desarrollos Especiales',
      light: false,
      svg: '<svg width="96" height="96" fill="none" stroke="var(--c-500)" viewBox="0 0 64 64" stroke-width="1.5" aria-hidden="true"><rect x="8" y="8" width="48" height="48" rx="2"/><path d="M24 32h16M32 24v16" stroke-linecap="round"/><circle cx="20" cy="20" r="4"/><circle cx="44" cy="44" r="4"/></svg>'
    }
  };

  var DIVISION_ORDER = ['metalicos', 'plasticos', 'racks', 'especiales'];

  /* ── Product-line metadata ── */
  var LINE_META = {
    forark:  { label: 'Línea Forark' },
    estanco: { label: 'Línea F60 Estanco' },
    din:     { label: 'Línea F60 DIN' },
    praga:   { label: 'Línea Praga' },
    boston:  { label: 'Línea Boston' },
    toledo:  { label: 'Línea Toledo PRFV' },
    viena:   { label: 'Línea Viena' },
    haiti:   { label: 'Línea Haiti' }
  };

  /* Lines per division — defines render order and which divs get sub-grouping */
  var LINE_ORDER = {
    metalicos: ['forark', 'estanco', 'din'],
    plasticos: ['praga', 'boston', 'toledo', 'viena', 'haiti']
  };

  /* ── Helpers ── */
  function getSearchTerm() {
    return searchInput ? searchInput.value.trim().toLowerCase() : '';
  }

  function matchesSearch(p, term) {
    if (!term) return true;
    return (
      p.name.toLowerCase().indexOf(term) !== -1 ||
      p.code.toLowerCase().indexOf(term) !== -1 ||
      p.desc.toLowerCase().indexOf(term) !== -1
    );
  }

  function getFilteredProducts() {
    var term = getSearchTerm();
    return PRODUCTS.filter(function (p) {
      var divMatch    = currentFilter === 'all' || p.div === currentFilter;
      var searchMatch = matchesSearch(p, term);
      return divMatch && searchMatch;
    });
  }

  /* ── Image helper: converts image path to contained img tag ── */
  function prodImg(src, alt) {
    return '<img src="' + src + '" alt="' + alt + '" ' +
      'style="width:100%;height:100%;object-fit:cover;object-position:center 20%;" ' +
      'loading="lazy">';
  }

  /* ── Card builder ── */
  function buildProductCard(p) {
    var meta   = DIV_META[p.div] || DIV_META.metalicos;
    var visual = (p.image ? prodImg(p.image, p.name) : null) || p.svg || meta.svg;
    var specs = p.specs.slice(0, 4).map(function (s) {
      return (
        '<div class="spec-row">' +
          '<span class="spec-k">' + s.k + '</span>' +
          '<span class="spec-v">' + s.v + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<article class="prod-card">' +
        '<div class="prod-img' + (meta.light ? ' light' : '') + '">' +
          visual +
        '</div>' +
        '<div class="prod-body">' +
          '<div class="prod-header">' +
            '<span class="prod-name">' + p.name + '</span>' +
            '<span class="badge badge-' + p.sc + '">' + p.sl + '</span>' +
          '</div>' +
          '<div class="prod-code">' + p.code + '</div>' +
          '<p class="prod-desc">' + p.desc + '</p>' +
          '<div class="specs-block">' + specs + '</div>' +
          '<a href="detalle.html?code=' + encodeURIComponent(p.code) + '" class="btn-solid full">Ver Ficha T\u00e9cnica</a>' +
        '</div>' +
      '</article>'
    );
  }

  /* ── Line card builder (ONE card per product line) ── */
  function buildLineCard(lineId, lineProducts) {
    /* Representative product: first one with an image, else first overall */
    var repProduct = lineProducts[0];
    for (var i = 0; i < lineProducts.length; i++) {
      if (lineProducts[i].image) { repProduct = lineProducts[i]; break; }
    }

    var divMeta  = DIV_META[repProduct.div] || DIV_META.metalicos;
    var lineName = (LINE_META[lineId] || {}).label || lineId;
    var varCount = lineProducts.length;

    /* Visual: representative image or SVG fallback */
    var visual = repProduct.image
      ? prodImg(repProduct.image, lineName)
      : (repProduct.svg || divMeta.svg);

    /* Badge: best stock status across all variants (green > yellow > red) */
    var sc = 'red', sl = 'Sin stock';
    lineProducts.forEach(function (p) {
      if (p.sc === 'green') { sc = 'green'; sl = 'Stock disponible'; }
      else if (p.sc === 'yellow' && sc !== 'green') { sc = 'yellow'; sl = 'Consultar stock'; }
    });

    /* Variant count label */
    var varLabel = varCount === 1 ? '1 variante' : varCount + ' variantes';

    return (
      '<article class="prod-card">' +
        '<div class="prod-img' + (divMeta.light ? ' light' : '') + '">' + visual + '</div>' +
        '<div class="prod-body">' +
          '<div class="prod-header">' +
            '<span class="prod-name">' + lineName + '</span>' +
            '<span class="badge badge-' + sc + '">' + sl + '</span>' +
          '</div>' +
          '<div class="prod-code">' + varLabel + '</div>' +
          '<p class="prod-desc">' + repProduct.desc + '</p>' +
          '<a href="linea.html?line=' + lineId + '" class="btn-solid full">Ver Ficha T\u00e9cnica</a>' +
        '</div>' +
      '</article>'
    );
  }

  /* ── Division section builder ── */
  function buildDivisionSection(divId, products) {
    var meta      = DIV_META[divId] || {};
    var label     = meta.label || divId;
    var lineOrder = LINE_ORDER[divId];
    var innerHtml;

    if (lineOrder && lineOrder.length) {
      /* One consolidated line card per product line, all in one grid */
      var lineCardsHtml = '';
      lineOrder.forEach(function (lineId) {
        var lineProducts = products.filter(function (p) { return p.line === lineId; });
        if (lineProducts.length > 0) {
          lineCardsHtml += buildLineCard(lineId, lineProducts);
        }
      });
      /* Catch-all: products with an unrecognised or missing line */
      var knownLines = lineOrder;
      var others = products.filter(function (p) {
        return !p.line || knownLines.indexOf(p.line) === -1;
      });
      if (others.length > 0) {
        lineCardsHtml += others.map(buildProductCard).join('');
      }
      innerHtml = '<div class="products-grid">' + lineCardsHtml + '</div>';
    } else {
      /* No sub-grouping (e.g. racks) — flat grid of individual cards */
      innerHtml = '<div class="products-grid">' + products.map(buildProductCard).join('') + '</div>';
    }

    return (
      '<div class="div-section">' +
        '<div class="div-head">' +
          '<h2>' + label + '</h2>' +
          '<div class="div-rule"></div>' +
        '</div>' +
        innerHtml +
      '</div>'
    );
  }

  /* ── Empty state ── */
  function buildEmptyState() {
    return (
      '<div class="products-empty">' +
        '<p>No se encontraron productos con los criterios seleccionados.</p>' +
      '</div>'
    );
  }

  /* ── Desarrollos Especiales: static editorial section ── */
  function buildEspecialesSection() {
    var icoArrow = '<svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>';
    return (
      '<div class="div-section">' +
        '<div class="div-head">' +
          '<h2>Desarrollos Especiales</h2>' +
          '<div class="div-rule"></div>' +
        '</div>' +
        '<div class="de-card">' +
          '<div class="de-mosaic" aria-hidden="true">' +
            '<img src="assets/images/de-04.webp" alt="" loading="lazy">' +
            '<img src="assets/images/de-02.webp" alt="" loading="lazy">' +
            '<img src="assets/images/de-05.webp" alt="" loading="lazy">' +
            '<img src="assets/images/de-09.webp" alt="" loading="lazy">' +
          '</div>' +
          '<div class="de-content">' +
            '<div class="de-badge">INGENIER\u00cdA PERSONALIZADA</div>' +
            '<h3>Ingenier\u00eda y fabricaci\u00f3n personalizada para proyectos industriales.</h3>' +
            '<p>Desarrollamos soluciones fuera de cat\u00e1logo adaptadas a requerimientos dimensionales, el\u00e9ctricos y operativos espec\u00edficos de cada instalaci\u00f3n industrial.</p>' +
            '<ul class="de-bullets">' +
              '<li>Adaptaciones dimensionales</li>' +
              '<li>Ingenier\u00eda aplicada</li>' +
              '<li>Integraci\u00f3n industrial</li>' +
              '<li>Fabricaci\u00f3n nacional</li>' +
            '</ul>' +
            '<div class="de-actions">' +
              '<a href="desarrollos.html" class="btn-solid full">Ver proyectos ' + icoArrow + '</a>' +
              '<a href="contacto.html?type=especial" class="btn-border">Solicitar desarrollo</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ── Render ── */
  function renderProducts() {
    var filtered = getFilteredProducts();
    var term     = getSearchTerm();
    var html     = '';

    /* Only bail on empty when the filter isn't pointing at especiales
       (which has no PRODUCTS[] entries by design) */
    if (filtered.length === 0 && currentFilter !== 'especiales') {
      container.innerHTML = buildEmptyState();
      return;
    }

    /*
     * Build a lookup of which div|line combos have at least one
     * product matching the current filter + search term.
     * This drives which line cards are visible — but the cards
     * themselves always use the FULL line product set.
     */
    var matchedLines = {};
    filtered.forEach(function (p) {
      matchedLines[p.div + '|' + p.line] = true;
    });

    /* Always render grouped by division → line, in every catalog state */
    DIVISION_ORDER.forEach(function (divId) {

      /* ── Desarrollos Especiales: static section, no PRODUCTS[] entries ── */
      if (divId === 'especiales') {
        /* Show when: filter is 'all' or 'especiales', and no active search term */
        if (!term && (currentFilter === 'all' || currentFilter === 'especiales')) {
          html += buildEspecialesSection();
        }
        return;
      }

      /* Hide regular divisions when browsing especiales */
      if (currentFilter === 'especiales') return;

      /* Skip divisions with no matched products */
      if (!filtered.some(function (p) { return p.div === divId; })) return;

      var meta      = DIV_META[divId] || {};
      var lineOrder = LINE_ORDER[divId];
      var innerHtml = '';

      if (lineOrder && lineOrder.length) {
        var lineCardsHtml = '';

        lineOrder.forEach(function (lineId) {
          /* Only show this line if it has a matched product */
          if (!matchedLines[divId + '|' + lineId]) return;
          /* Always use the full line product set for the card content */
          var allLineProds = PRODUCTS.filter(function (p) {
            return p.div === divId && p.line === lineId;
          });
          lineCardsHtml += buildLineCard(lineId, allLineProds);
        });

        /* Catch-all: lines not in LINE_ORDER */
        var knownLines = lineOrder;
        PRODUCTS.filter(function (p) {
          return p.div === divId &&
                 (!p.line || knownLines.indexOf(p.line) === -1) &&
                 matchedLines[p.div + '|' + p.line];
        }).forEach(function (p) {
          lineCardsHtml += buildProductCard(p);
        });

        innerHtml = '<div class="products-grid">' + lineCardsHtml + '</div>';

      } else {
        /* No line grouping defined (racks): individual cards for matched products */
        innerHtml = '<div class="products-grid">' +
          filtered
            .filter(function (p) { return p.div === divId; })
            .map(buildProductCard)
            .join('') +
          '</div>';
      }

      html += (
        '<div class="div-section">' +
          '<div class="div-head">' +
            '<h2>' + (meta.label || divId) + '</h2>' +
            '<div class="div-rule"></div>' +
          '</div>' +
          innerHtml +
        '</div>'
      );
    });

    container.innerHTML = html || buildEmptyState();
  }

  /* ── Set filter ── */
  function setFilter(filter) {
    currentFilter = filter;
    filterBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderProducts();
  }

  /* ── Bind filter buttons ── */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFilter(btn.dataset.filter || 'all');
    });
  });

  /* ── Bind search ── */
  if (searchInput) {
    searchInput.addEventListener('input', renderProducts);
  }

  /* ── Read URL param and initialize ── */
  var params    = new URLSearchParams(window.location.search);
  var urlFilter = params.get('filter');
  var validDivs = ['metalicos', 'plasticos', 'racks', 'especiales'];

  if (urlFilter && validDivs.indexOf(urlFilter) !== -1) {
    setFilter(urlFilter);
  } else {
    renderProducts();
  }

}());
