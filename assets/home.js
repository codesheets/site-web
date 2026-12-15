/* Script de l'accueil (index.html et en/index.html), chargé en fin de <body>. */
/* Un clic sur un lien du menu Services referme le panneau pour laisser voir la section. */
document.querySelectorAll('.nav__item').forEach(function (item) {
  var menu = item.querySelector('.nav__menu');
  if (!menu) return;
  menu.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;
    item.classList.add('is-dismissed');
    if (document.activeElement) document.activeElement.blur();
    /* Un service : on affiche toute sa liste sous la barre du haut et on ouvre son panneau. */
    var row = document.querySelector('[data-peek-to]' + link.getAttribute('href'));
    var group = row && row.closest('[data-peek]');
    if (!group) return;
    e.preventDefault();
    csRevealNow(group.closest('main > section'));
    var navH = document.querySelector('.nav').offsetHeight;
    window.scrollTo({ top: group.getBoundingClientRect().top + window.scrollY - navH - 24 });
    row.click();
    history.replaceState(null, '', link.getAttribute('href'));
  });
  item.addEventListener('mouseleave', function () { item.classList.remove('is-dismissed'); });
  item.querySelector('.nav__link').addEventListener('focus', function () { item.classList.remove('is-dismissed'); });
});
/* En-tête : vert (nav--tone, assets/system.css) tant qu'il est posé sur le hero vert, clair ensuite.
   La rubrique du menu dont la section est à l'écran porte aria-current="location" (trait sous le mot). */
(function () {
  var nav = document.querySelector('.nav');
  var hero = document.querySelector('main > .hero.ground-brand');
  if (!nav) return;
  var links = {};
  nav.querySelectorAll('.nav__links .nav__link').forEach(function (a) { links[a.getAttribute('href')] = a; });
  var spy = { services: '#services', securite: '#services', expertise: '#expertise', methode: '#methode' };
  var sections = Array.prototype.filter.call(document.querySelectorAll('main > section[id]'), function (s) { return spy[s.id]; });
  var current = null;
  function update() {
    var navH = nav.offsetHeight;
    if (hero) nav.classList.toggle('nav--tone', hero.getBoundingClientRect().bottom > navH + 1);
    var line = window.innerHeight * 0.4, found = null;
    sections.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) found = links[spy[s.id]]; });
    if (found === current) return;
    if (current) current.removeAttribute('aria-current');
    if (found) found.setAttribute('aria-current', 'location');
    current = found;
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
})();
/* La carte de service dont le panneau « Pour votre entreprise » est affiché porte aria-current="true",
   à toutes les largeurs (system.js ne marque la ligne ouverte qu'à partir de 1024 px). La bordure verte
   de la carte suit cet attribut (assets/site.css). */
document.querySelectorAll('[data-peek]').forEach(function (root) {
  var rows = root.querySelectorAll('[data-peek-to]');
  var panels = root.querySelectorAll('[data-peek-for]');
  if (!rows.length || !panels.length) return;
  function sync() {
    var open = '';
    panels.forEach(function (p) { if (!p.hidden) open = p.getAttribute('data-peek-for'); });
    rows.forEach(function (r) {
      if (r.getAttribute('data-peek-to') === open) r.setAttribute('aria-current', 'true');
      else r.removeAttribute('aria-current');
    });
  }
  sync();
  var mo = new MutationObserver(sync);
  panels.forEach(function (p) { mo.observe(p, { attributes: true, attributeFilter: ['hidden'] }); });
});
/* Affiche une section tout de suite, sans transition : avant de mesurer sa position (menu Services)
   ou quand l'adresse vise un de ses éléments (lien direct), sinon son décalage de 16 px fausse le défilement. */
function csRevealNow(section) {
  if (!section || section.classList.contains('is-in')) return;
  var wrap = section.querySelector(':scope > .wrap');
  if (wrap) wrap.style.transition = 'none';
  section.classList.add('is-in');
  if (wrap) { wrap.getBoundingClientRect(); wrap.style.transition = ''; }
}
/* Apparition douce des sections au défilement (styles dans assets/site.css). Rien sans IntersectionObserver,
   avec un mouvement réduit, data-motion="off" ou un navigateur piloté (captures d'écran) : tout reste visible. */
(function () {
  var html = document.documentElement;
  if (!('IntersectionObserver' in window) || navigator.webdriver || html.getAttribute('data-motion') === 'off' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sections = document.querySelectorAll('main > section:not(.hero)');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  html.classList.add('cs-reveal');
  var target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) csRevealNow(target.closest('main > section'));
  sections.forEach(function (s) {
    var r = s.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) s.classList.add('is-in'); else io.observe(s);
  });
})();
