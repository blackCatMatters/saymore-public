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
