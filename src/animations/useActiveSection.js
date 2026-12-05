// useActiveSection : renvoie l'id de la section actuellement au milieu de l'écran
// (ex. "projets", "parcours"…). Sert à souligner le bon lien dans la Navbar.
// Utilise IntersectionObserver : le navigateur nous prévient, pas besoin d'écouter le scroll.
import { useEffect, useState } from "react";

// ids : tableau d'identifiants de sections, DANS L'ORDRE de la page. Il doit être STABLE
// (déclaré hors du composant), sinon l'observateur serait recréé à chaque rendu.
export default function useActiveSection(ids) {
  const [actif, setActif] = useState(null);

  useEffect(() => {
    // Les sections qui traversent actuellement la bande de détection.
    // On garde cette liste à jour (au lieu de se fier au dernier événement reçu) :
    // le navigateur peut envoyer plusieurs changements d'un coup, dans le désordre.
    const visibles = new Set();

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (entree.isIntersecting) visibles.add(entree.target.id);
          else visibles.delete(entree.target.id);
        });
        // S'il y en a plusieurs (frontière entre deux sections), on garde la plus basse dans la page
        const presentes = ids.filter((id) => visibles.has(id));
        setActif(presentes.length ? presentes[presentes.length - 1] : null);
      },
      // On ne regarde qu'une fine bande au milieu de l'écran (de 45 % à 50 % de la hauteur) :
      // la section qui la traverse est considérée comme "active".
      { rootMargin: "-45% 0px -50% 0px" },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observateur.observe(element);
    });

    // Nettoyage quand le composant disparaît
    return () => observateur.disconnect();
  }, [ids]);

  return actif;
}
