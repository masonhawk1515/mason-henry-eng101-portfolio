// Mason Henry — ENG 101 Portfolio
(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Figures that have not been added yet: show a labeled placeholder instead of a broken image
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    function showFallback() {
      var box = document.createElement('div');
      box.className = 'placeholder';
      box.textContent = img.getAttribute('data-fallback');
      img.replaceWith(box);
    }
    if (img.complete && img.naturalWidth === 0) showFallback();
    else img.addEventListener('error', showFallback);
  });

  // Files that have not been added yet: if the file is now in the folder, turn the card into a working link
  document.querySelectorAll('[data-pending-src]').forEach(function (card) {
    var src = card.getAttribute('data-pending-src');
    if (!window.fetch || location.protocol === 'file:') return;
    fetch(src, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) return;
      var a = document.createElement('a');
      a.className = card.className.replace('pending', '').trim();
      a.href = src;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = card.innerHTML;
      var open = a.querySelector('.open');
      if (open) open.textContent = 'Open ↗';
      var hint = a.querySelector('[data-pending-hint]');
      if (hint) hint.remove();
      card.replaceWith(a);
    }).catch(function () {});
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
