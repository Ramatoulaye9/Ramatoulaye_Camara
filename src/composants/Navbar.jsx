// Barre de navigation collée en haut de la page.
// - Grand écran (lg et +) : logo + liens + bouton "Me contacter" + bouton de langue.
// - Petit écran : logo + bouton burger qui ouvre un menu déroulant.
// Les liens sont des ancres (#projets…) : ils font défiler jusqu'à la section qui a cet id.
//
// ANIMATIONS
// - La barre se cache quand on descend et réapparaît dès qu'on remonte.
// - Une barre de progression se remplit sous la Navbar pendant la lecture.
// - Le lien de la section visible est souligné, et le trait GLISSE d'un lien à l'autre.
// - Le menu mobile se déroule, ses liens arrivent en cascade, l'icône burger pivote.
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { LuMenu, LuX } from "react-icons/lu";
import Logo from "../assets/Logo.png";
import { useLang } from "../i18n/LangContext";
import { EASE, ITEM_HAUT, SPRING_VIF } from "../animations/config";
import useActiveSection from "../animations/useActiveSection";
import ScrollProgress from "../animations/ScrollProgress";
import LangToggle from "./LangToggle";

// Liens de la barre : "key" = clé dans t.nav (fr.json / en.json), "id" = id de la section visée.
const LIENS = [
  { key: "works", id: "projets" },
  { key: "what", id: "realise" },
  { key: "path", id: "parcours" },
  { key: "tools", id: "outils" },
];

// Sections observées pour savoir laquelle est visible. Défini ICI (hors du composant)
// pour que le tableau reste le même à chaque rendu.
const SECTIONS_SUIVIES = [
  "accueil",
  "projets",
  "realise",
  "parcours",
  "outils",
  "apprendre",
  "contact",
];

// Animation du menu mobile : le panneau se déroule, puis ses liens arrivent l'un après l'autre
const MENU = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: "auto",
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.07,
    },
  },
};

const Navbar = () => {
  const { t } = useLang();
  // Le menu mobile est-il ouvert ?
  const [ouvert, setOuvert] = useState(false);
  // La barre est-elle cachée (on descend) ?
  const [cachee, setCachee] = useState(false);
  // Section actuellement visible (pour souligner le bon lien)
  const actif = useActiveSection(SECTIONS_SUIVIES);

  // Après un clic sur un lien, la page défile toute seule vers le bas : on empêche la barre
  // de se cacher pendant ce défilement. "verrou" = heure (en ms) jusqu'à laquelle elle reste visible.
  const verrou = useRef(0);

  // À chaque mouvement de défilement : on compare avec la position précédente
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const precedent = scrollY.getPrevious() ?? 0;
    if (Date.now() < verrou.current) return;
    if (y > precedent && y > 120 && !ouvert) {
      setCachee(true); // on descend (et on n'est pas tout en haut) → on cache
    } else if (y < precedent) {
      setCachee(false); // on remonte → on montre
    }
  });

  // Appelé au clic sur n'importe quel lien : garde la barre visible puis ferme le menu mobile
  const choisir = () => {
    verrou.current = Date.now() + 900;
    setCachee(false);
    setOuvert(false);
  };

  return (
    // sticky top-0 : reste visible en haut quand on défile ; z-50 : passe au-dessus du reste
    // backdrop-blur : léger flou du contenu qui passe dessous
    // animate y : la barre glisse hors de l'écran (-100 %) quand "cachee" est vrai
    <motion.header
      animate={{ y: cachee ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: EASE }}
      className="sticky top-0 z-50 border-b border-lavender bg-light/90 backdrop-blur"
    >
      <nav
        aria-label="Navigation principale"
        className="flex items-center justify-between px-5 py-3 sm:px-10 xl:px-20"
      >
        {/* ---------- Logo + nom (le logo fait un petit "wiggle" au survol) ---------- */}
        <a href="#top" className="flex items-center gap-3" onClick={choisir}>
          <motion.img
            src={Logo}
            alt=""
            className="h-9 w-9"
            whileHover={{ rotate: [0, -14, 10, -6, 0], scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <span className="whitespace-nowrap font-serif text-lg font-semibold text-ink">
            Ramatoulaye Camara
          </span>
        </a>

        {/* ---------- Menu grand écran (caché sous lg) ---------- */}
        <ul className="hidden items-center gap-8 whitespace-nowrap xl:flex">
          {LIENS.map((lien) => (
            <li key={lien.key}>
              <a
                href={`#${lien.id}`}
                onClick={choisir}
                // after:… = petit trait qui grandit au survol (pour les liens non actifs)
                className={`relative block whitespace-nowrap py-1 font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-medium after:transition-transform hover:after:scale-x-100 ${
                  actif === lien.id ? "text-deep" : "text-ink hover:text-deep"
                }`}
              >
                {t.nav[lien.key]}
                {/* Le trait du lien actif. layoutId : Motion le fait GLISSER d'un lien à l'autre. */}
                {actif === lien.id && (
                  <motion.span
                    layoutId="nav-soulignement"
                    transition={SPRING_VIF}
                    className="absolute -bottom-0.5 left-0 z-10 h-0.5 w-full bg-deep"
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <motion.a
              href="#contact"
              onClick={choisir}
              whileHover={{ y: -2 }}
              whileTap={{ y: 2, scale: 0.97 }}
              className="block whitespace-nowrap bg-deep px-5 py-2 font-semibold text-light shadow-[4px_4px_0_var(--color-medium)] transition-shadow hover:shadow-[6px_6px_0_var(--color-medium)]"
            >
              {t.nav.contact}
            </motion.a>
          </li>
          <li>
            <LangToggle />
          </li>
        </ul>

        {/* ---------- Bouton burger (visible sous lg seulement) ---------- */}
        <div className="flex items-center gap-3 xl:hidden">
          <motion.a
            href="#contact"
            onClick={choisir}
            className="hidden bg-deep px-3 py-2 text-sm font-semibold text-light shadow-[4px_4px_0_var(--color-medium)] sm:block"
          >
            {t.nav.contact}
          </motion.a>
          <div className="hidden sm:block">
            <LangToggle />
          </div>
          <button
            type="button"
            onClick={() => setOuvert(!ouvert)}
            // aria-expanded : indique aux lecteurs d'écran si le menu est ouvert
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            className="text-ink xl:hidden"
          >
            {/* L'icône pivote en changeant : le burger tourne et devient une croix */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={ouvert ? "croix" : "burger"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                {ouvert ? (
                  <LuX className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <LuMenu className="h-7 w-7" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ---------- Menu déroulant mobile ---------- */}
      {/* AnimatePresence permet d'animer aussi la DISPARITION du menu (exit) */}
      <AnimatePresence>
        {ouvert && (
          <motion.ul
            id="menu-mobile"
            variants={MENU}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="flex flex-col gap-5 overflow-hidden border-t border-lavender px-5 sm:px-10 xl:hidden"
          >
            {LIENS.map((lien, i) => (
              <motion.li
                key={lien.key}
                variants={ITEM_HAUT}
                // le premier lien a un peu d'espace au-dessus du trait
                className={i === 0 ? "pt-6" : ""}
              >
                {/* On referme le menu au clic, sinon il resterait ouvert après le défilement */}
                <a
                  href={`#${lien.id}`}
                  onClick={choisir}
                  className={`text-lg font-medium ${actif === lien.id ? "text-deep" : ""}`}
                >
                  {t.nav[lien.key]}
                </a>
              </motion.li>
            ))}
            <motion.li variants={ITEM_HAUT}>
              <a
                href="#contact"
                onClick={choisir}
                className="inline-block bg-deep px-5 py-2 font-semibold text-light shadow-[4px_4px_0_var(--color-medium)]"
              >
                {t.nav.contact}
              </a>
            </motion.li>
            <motion.li variants={ITEM_HAUT} className="pb-6">
              <LangToggle />
            </motion.li>
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Barre de progression de lecture, collée au bas de la Navbar */}
      <ScrollProgress />
    </motion.header>
  );
};

export default Navbar;
