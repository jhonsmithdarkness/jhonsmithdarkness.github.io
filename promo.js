(function () {
  var section = document.getElementById('promos');
  if (!section) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cardHtml(item, i) {
    var title = esc(item.titulo || '');
    var desc = esc(item.desc || '');
    var url = esc(item.url || '');
    var img = esc(item.img || '');
    var selo = item.selo ? '<span class="selo">' + esc(item.selo) + '</span>' : '';
    var delay = ((i % 5) * 0.35).toFixed(2);
    var eager = i < 2 ? 'eager' : 'lazy';
    return (
      '<article class="card ml promo-card" style="--d:' + delay + 's">' +
        '<a class="thumb" href="' + url + '" target="_blank" rel="sponsored noopener noreferrer" aria-label="' + title + '" tabindex="-1">' +
          selo +
          '<img src="' + img + '" alt="' + title + '" width="600" height="600" loading="' + eager + '" decoding="async">' +
        '</a>' +
        '<div class="info"><h3>' + title + '</h3>' +
        (desc ? '<p>' + desc + '</p>' : '') +
        '<a class="btn" href="' + url + '" target="_blank" rel="sponsored noopener noreferrer">Comprar <span aria-hidden="true">↗</span></a></div>' +
      '</article>'
    );
  }

  function apply(data) {
    if (!data || !Array.isArray(data.itens) || !data.itens.length) {
      section.hidden = true;
      var chip = document.querySelector('.chips a[href="#promos"]');
      if (chip) chip.hidden = true;
      return;
    }
    var meta = section.querySelector('.head .meta');
    if (meta) meta.textContent = data.periodo || data.semana || '';
    var h2 = section.querySelector('.head h2');
    if (h2 && data.titulo) h2.textContent = data.titulo;
    var grid = section.querySelector('.grid');
    if (grid) grid.innerHTML = data.itens.map(cardHtml).join('');
    section.hidden = false;
  }

  fetch('promo-semana.json', { cache: 'no-store' })
    .then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    })
    .then(apply)
    .catch(function () {
      /* Keep the static cards already in the HTML. */
    });
})();
