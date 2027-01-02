// Prompt 100 : le lien entre la voix d'une page (visite, capsules) et le jeu. Ajouté par outils/copier-capsules.mjs avant le
// code de la page. Une seule voix à la fois ; le jeu est prévenu quand elle parle (il baisse la musique) et peut la couper.
(() => {
  const Vrai = window.Audio;
  let voix = null, parle = false;
  const dire = () => {
    const p = !!voix && !voix.paused && !voix.ended && !voix.error;
    if (p === parle) return;
    parle = p;
    if (window.parent !== window) window.parent.postMessage({ camps: 'voix', parle: p }, location.origin);
  };
  const couper = () => { voix?.pause(); dire(); };
  window.Audio = function (src) {
    voix?.pause();
    const a = (voix = new Vrai(src));
    for (const e of ['play', 'playing', 'pause', 'ended', 'error']) a.addEventListener(e, () => a === voix && dire());
    return a;
  };
  addEventListener('pagehide', couper);
  document.addEventListener('visibilitychange', () => document.hidden && couper()); // l'appli passe en arrière-plan
  window.campsVoix = { couper, etat: () => ({ parle: !!voix && !voix.paused && !voix.ended && !voix.error, src: voix?.src.split('/').pop() ?? '', temps: voix?.currentTime ?? 0, erreur: voix?.error?.code ?? 0 }) };
})();
