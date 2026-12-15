/* Chargé en tête de chaque page, sans defer : il doit agir avant le premier affichage.
   Les pages n'ont plus de script intégré, pour que la politique de sécurité (CSP, balise meta des pages)
   puisse n'autoriser que les scripts du site (script-src 'self'). */

/* Entrée de la page (assets/motion/motion.css) */
document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);
/* credits.html : <script src="assets/head.js" data-mo> */
if (document.currentScript && document.currentScript.hasAttribute('data-mo')) {
  document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);
}

/* Une adresse avec une ancre (#top, #devis…) : le navigateur y ramène la page à la fin du chargement,
   même si le visiteur a déjà commencé à défiler. Dès qu'il défile pendant le chargement, on retire
   l'ancre de l'adresse pour qu'il reste où il est. */
(function () {
  if (!location.hash || document.readyState === 'complete') return;
  var types = ['wheel', 'touchmove', 'keydown'];
  function off() { types.forEach(function (t) { removeEventListener(t, drop, true); }); }
  function drop() {
    off();
    if (document.readyState !== 'complete' && location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  }
  types.forEach(function (t) { addEventListener(t, drop, { capture: true, passive: true }); });
  addEventListener('load', off);
})();
