// Plays the app's own voice; in the first phrase, each word lights up as it is said.
(function () {
  var audio = new Audio();
  var spans = [];
  function clear() { spans.forEach(function (s) { s.classList.remove('on'); }); }
  function light() {
    var t = audio.currentTime;
    spans.forEach(function (s) { s.classList.toggle('on', t >= +s.dataset.from && t <= +s.dataset.to); });
    if (audio.paused || audio.ended) clear(); else requestAnimationFrame(light);
  }
  document.querySelectorAll('button[data-sound]').forEach(function (button) {
    button.addEventListener('click', function () {
      clear();
      var phrase = document.getElementById(button.getAttribute('aria-describedby'));
      spans = phrase ? Array.from(phrase.querySelectorAll('[data-from]')) : [];
      audio.src = button.dataset.sound;
      audio.play().then(function () { requestAnimationFrame(light); }).catch(clear);
    });
  });
})();

// The bar at the top: marks the part of the page being read.
(function () {
  var links = Array.from(document.querySelectorAll('nav.parts a[href^="#"]'));
  var parts = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  // On a narrow phone the row slides: keep the marked link in sight.
  function show(a) { var row = a.parentNode; row.scrollLeft = a.offsetLeft - row.offsetLeft - 40; }
  document.querySelectorAll('nav.parts [aria-current="page"]').forEach(show);
  function mark() {
    var now = -1;
    parts.forEach(function (p, i) { if (p.getBoundingClientRect().top < innerHeight * 0.4) now = i; });
    links.forEach(function (a, i) {
      if (i === now) { if (!a.hasAttribute('aria-current')) { a.setAttribute('aria-current', 'true'); show(a); } } else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
})();

// Phones and tablets: a button opens and closes the links of the bar.
(function () {
  var header = document.querySelector('header');
  var bar = header && header.querySelector('.wrap');
  if (!bar || !bar.querySelector('nav.parts')) return;
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'menu-button';
  button.innerHTML = '<i></i><i></i><i></i>';
  bar.appendChild(button);
  header.classList.add('menu');
  function set(open) {
    header.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', 'Menu');
  }
  button.addEventListener('click', function () { set(!header.classList.contains('open')); });
  header.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('open')) { set(false); button.focus(); }
  });
  set(false);
})();
