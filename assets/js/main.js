// Mobile navigation toggle
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
  }

  // Mark presentations whose month has not yet ended as "Upcoming".
  // Runs in the visitor's browser, so labels stay correct without rebuilding the site.
  var months = ['january','february','march','april','may','june','july','august','september','october','november','december'];
  var now = new Date();
  document.querySelectorAll('[data-event-date]').forEach(function (el) {
    var parts = el.getAttribute('data-event-date').trim().split(/\s+/);
    var year = parseInt(parts[parts.length - 1], 10);
    var m = parts.length > 1 ? months.indexOf(parts[0].toLowerCase()) : 11;
    if (isNaN(year) || m < 0) return;
    var endOfMonth = new Date(year, m + 1, 0, 23, 59, 59);
    if (endOfMonth >= now) {
      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = 'Upcoming';
      var p = el.querySelector('p');
      if (p) p.appendChild(badge);
    }
  });

  // Home page: hide "Upcoming" items whose month has ended; hide the list if none remain.
  document.querySelectorAll('[data-month]').forEach(function (li) {
    var parts = li.getAttribute('data-month').split('-');
    var end = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 23, 59, 59);
    if (!isNaN(end) && end < now) li.remove();
  });
  var up = document.getElementById('upcoming');
  if (up && !up.querySelector('li')) {
    up.remove();
    var lower = document.getElementById('home-lower');
    if (lower) lower.classList.remove('two-col');
  }
})();
