// useIsDesktop : vrai seulement sur un grand écran avec une vraie souris.
// Sert à couper les effets "souris" et la parallaxe sur téléphone/tablette,
// où ils seraient inutiles (pas de curseur) et coûteux pour la batterie.
import { useSyncExternalStore } from "react";

const REQUETE = "(pointer: fine) and (min-width: 1024px)";

// Dit à React d'être prévenu quand la réponse change (ex. on redimensionne la fenêtre)
const abonner = (callback) => {
  const media = window.matchMedia(REQUETE);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

export default function useIsDesktop() {
  // 3e argument : valeur utilisée avant que le navigateur réponde (toujours "non")
  return useSyncExternalStore(
    abonner,
    () => window.matchMedia(REQUETE).matches,
    () => false,
  );
}
