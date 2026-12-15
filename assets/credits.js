/* Script de credits.html, chargé en fin de <body>. */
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
    if (link.getAttribute('href').charAt(0) !== '#') return;   /* un lien vers l'accueil : la page s'en charge */
    var row = document.querySelector('[data-peek-to]' + link.getAttribute('href'));
    var group = row && row.closest('[data-peek]');
    if (!group) return;
    e.preventDefault();
    var navH = document.querySelector('.nav').offsetHeight;
    window.scrollTo({ top: group.getBoundingClientRect().top + window.scrollY - navH - 24 });
    row.click();
    history.replaceState(null, '', link.getAttribute('href'));
  });
  item.addEventListener('mouseleave', function () { item.classList.remove('is-dismissed'); });
  item.querySelector('.nav__link').addEventListener('focus', function () { item.classList.remove('is-dismissed'); });
});
