(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  // Mobile menu: toggle, and close after choosing a section.
  function setOpen(open) {
    if (!btn || !nav) return;
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  if (btn) btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  if (nav) nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });

  // Thin line under the header once the page scrolls.
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Highlight the menu item for the section currently on screen.
  var links = document.querySelectorAll('.site-nav a[data-section]');
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('data-section')] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  var months = ['january','february','march','april','may','june','july','august','september','october','november','december'];
  var now = new Date();

  // Presentations whose month has not yet ended get an "Upcoming" label.
  document.querySelectorAll('[data-event-date]').forEach(function (el) {
    var parts = el.getAttribute('data-event-date').trim().split(/\s+/);
    var year = parseInt(parts[parts.length - 1], 10);
    var m = parts.length > 1 ? months.indexOf(parts[0].toLowerCase()) : 11;
    if (isNaN(year) || m < 0) return;
    if (new Date(year, m + 1, 0, 23, 59, 59) >= now) {
      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = 'Upcoming';
      var p = el.querySelector('p');
      if (p) p.appendChild(badge);
    }
  });

  // "Upcoming" band: hide items whose month has ended; hide the band if none remain.
  document.querySelectorAll('[data-month]').forEach(function (li) {
    var parts = li.getAttribute('data-month').split('-');
    var end = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 23, 59, 59);
    if (!isNaN(end) && end < now) li.remove();
  });
  var up = document.getElementById('upcoming');
  if (up && !up.querySelector('li')) up.remove();
})();
