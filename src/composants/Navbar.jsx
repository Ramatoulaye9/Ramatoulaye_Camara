// Barre de navigation collée en haut de la page.
// - Grand écran (xl et +) : logo + liens + bouton "Me contacter" + bouton de langue.
// - Petit écran : logo + bouton de langue + burger. Le burger ouvre un MENU LATÉRAL (tiroir à droite)
//   avec les liens, le bouton "Me contacter" et les contacts (Email, LinkedIn, GitHub).
// Les liens sont des ancres (#projets…) : ils font défiler jusqu'à la section qui a cet id.
//
// ANIMATIONS
// - La barre se cache quand on descend et réapparaît dès qu'on remonte.
// - Une barre de progression se remplit sous la Navbar pendant la lecture.
// - Le lien de la section visible est souligné, et le trait GLISSE d'un lien à l'autre.
// - Le tiroir glisse depuis la droite sur un fond sombre, ses éléments arrivent en cascade.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { LuMenu, LuX, LuMail } from "react-icons/lu";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { PiSparkleFill } from "react-icons/pi";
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

// ---------- Animations du tiroir ----------
// COUCHE : conteneur qui transmet hidden / visible au fond et au panneau
const COUCHE = { hidden: {}, visible: {} };
// FOND : le fond sombre apparaît en fondu
const FOND = {
  hidden: { opacity: 0, transition: { duration: 0.2 } },
  visible: { opacity: 1, transition: { duration: 0.25 } },
};
// PANNEAU : glisse depuis la droite, puis ses éléments arrivent l'un après l'autre
const PANNEAU = {
  hidden: { x: "100%", transition: { duration: 0.3, ease: EASE } },
  visible: {
    x: 0,
    transition: {
      duration: 0.35,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

// Contacts affichés en bas du tiroir (mêmes que dans la section Contact)
const CONTACTS = [
  { key: "email", icone: LuMail, href: `mailto:ramatoulaye9@gmail.com` },
  {
    key: "linkedin",
    icone: FaLinkedin,
    href: "https://www.linkedin.com/in/ramatoulaye-camara-832022355",
  },
  { key: "github", icone: FaGithub, href: "https://github.com/Ramatoulaye9" },
];

const Navbar = () => {
  const { t } = useLang();
  // Le tiroir est-il ouvert ?
  const [ouvert, setOuvert] = useState(false);
  // La barre est-elle cachée (on descend) ?
  const [cachee, setCachee] = useState(false);
  // Section actuellement visible (pour souligner le bon lien)
  const actif = useActiveSection(SECTIONS_SUIVIES);
  // Bouton "fermer" du tiroir : il reçoit le focus à l'ouverture
  const boutonFermer = useRef(null);

  // Le menu complet tient-il sur la même ligne que le logo ? Sinon : burger + tiroir.
  // On MESURE les largeurs réelles, donc ça marche en français comme en anglais.
  const [compact, setCompact] = useState(false);
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuRef = useRef(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const mesurer = () => {
      if (!logoRef.current || !menuRef.current) return;

      const style = getComputedStyle(nav);
      const dispo =
        nav.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);

      // Logo + menu complet + espace minimal de 32 px
      const besoin =
        logoRef.current.offsetWidth + menuRef.current.offsetWidth + 32;

      const doitEtreCompact = besoin > dispo;

      setCompact(doitEtreCompact);

      // Si le menu complet tient à nouveau, on ferme le tiroir
      if (!doitEtreCompact) {
        setOuvert(false);
      }
    };

    mesurer();
    const observer = new ResizeObserver(mesurer);
    observer.observe(nav);
    // Une fois les polices chargées, la largeur des textes peut changer
    document.fonts?.ready.then(mesurer);
    return () => observer.disconnect();
  }, [t]); // t change avec la langue : les textes aussi

  // Après un clic sur un lien, la page défile toute seule vers le bas : on empêche la barre
  // de se cacher pendant ce défilement.
  const verrou = useRef(false);

  // À chaque mouvement de défilement : on compare avec la position précédente
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const precedent = scrollY.getPrevious() ?? 0;
    if (verrou.current) return;
    if (y > precedent && y > 120 && !ouvert) {
      setCachee(true); // on descend (et on n'est pas tout en haut) → on cache
    } else if (y < precedent) {
      setCachee(false); // on remonte → on montre
    }
  });

  // Tant que le tiroir est ouvert : la page derrière ne défile plus, Échap le ferme
  useEffect(() => {
    if (!ouvert) return;

    const overflowAvant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    boutonFermer.current?.focus({ preventScroll: true });

    const surEchap = (e) => {
      if (e.key === "Escape") setOuvert(false);
    };
    window.addEventListener("keydown", surEchap);

    return () => {
      document.body.style.overflow = overflowAvant;
      window.removeEventListener("keydown", surEchap);
    };
  }, [ouvert]);

  // Appelé au clic sur n'importe quel lien : garde la barre visible puis ferme le tiroir
  const choisir = () => {
    verrou.current = true;
    window.setTimeout(() => {
      verrou.current = false;
    }, 900);
    setCachee(false);
    setOuvert(false);
  };

  // Depuis le tiroir : on le ferme, puis on attend la fin de sa disparition (le défilement de la page
  // est bloqué tant qu'il est ouvert) avant de défiler vers la section.
  const allerSection = (e, id) => {
    e.preventDefault();
    choisir();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }, 350);
  };

  return (
    // Fragment : le tiroir est placé À CÔTÉ de la barre, pas dedans. La barre a un backdrop-blur et
    // une animation de position (transform) : à l'intérieur, un élément "fixed" ne couvrirait plus
    // l'écran mais seulement la barre.
    <>
      {/* sticky top-0 : reste visible en haut quand on défile ; z-50 : passe au-dessus du reste */}
      <motion.header
        animate={{ y: cachee ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="sticky top-0 z-50 border-b border-lavender bg-light/90 backdrop-blur"
      >
        <nav
          ref={navRef}
          aria-label="Navigation principale"
          className="flex items-center justify-between px-5 py-3 sm:px-10 xl:px-20"
        >
          {/* ---------- Logo + nom (le logo fait un petit "wiggle" au survol) ---------- */}
          {/* Sous 360 px, le nom est masqué visuellement (mais lu par les lecteurs d'écran) pour tout faire tenir */}
          <a
            ref={logoRef}
            href="#top"
            className="flex items-center gap-3"
            onClick={choisir}
          >
            <motion.img
              src={Logo}
              alt=""
              className="h-9 w-9"
              whileHover={{ rotate: [0, -14, 10, -6, 0], scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <span className="whitespace-nowrap font-serif text-base font-semibold text-ink max-[359px]:sr-only sm:text-lg">
              Ramatoulaye Camara
            </span>
          </a>

          {/* ---------- Menu grand écran (caché sous xl) ---------- */}
          <ul
            ref={menuRef}
            aria-hidden={compact}
            className={`items-center gap-8 whitespace-nowrap ${
              compact ? "invisible absolute left-[-9999px] top-0 flex" : "flex"
            }`}
          >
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

          {/* ---------- Petit écran : (bouton Contact dès sm) + langue + burger ---------- */}
          <div
            className={`items-center gap-3 xl:hidden ${
              compact ? "flex" : "hidden"
            }`}
          >
            <motion.a
              href="#contact"
              onClick={choisir}
              className="hidden bg-deep px-3 py-2 text-sm font-semibold text-light shadow-[4px_4px_0_var(--color-medium)] sm:block"
            >
              {t.nav.contact}
            </motion.a>
            {/* Le bouton de langue est toujours visible, à côté du burger */}
            <LangToggle />
            <button
              type="button"
              onClick={() => setOuvert(true)}
              aria-haspopup="dialog"
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              aria-label="Ouvrir le menu"
              className="text-ink"
            >
              <LuMenu className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        </nav>

        {/* Barre de progression de lecture, collée au bas de la Navbar */}
        <ScrollProgress />
      </motion.header>

      {/* ---------- Tiroir (menu latéral) : petit écran seulement ---------- */}
      {/* AnimatePresence permet d'animer aussi la DISPARITION du tiroir (exit) */}
      <AnimatePresence>
        {ouvert && (
          <motion.div
            key="tiroir"
            variants={COUCHE}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-60 xl:hidden"
          >
            {/* Fond sombre : un clic dessus ferme le tiroir */}
            <motion.div
              variants={FOND}
              onClick={() => setOuvert(false)}
              aria-hidden="true"
              className="absolute inset-0 bg-ink/50"
            />

            <motion.aside
              id="menu-mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              variants={PANNEAU}
              className="absolute inset-y-0 right-0 flex w-[min(85vw,20rem)] flex-col overflow-y-auto border-l-2 border-ink bg-light px-6 py-5 shadow-[-8px_0_0_var(--color-medium)]"
            >
              {/* En-tête du tiroir : logo + bouton fermer */}
              <div className="flex items-center justify-between">
                <img src={Logo} alt="" aria-hidden="true" className="h-9 w-9" />
                <button
                  ref={boutonFermer}
                  type="button"
                  onClick={() => setOuvert(false)}
                  aria-label="Fermer le menu"
                  className="text-ink"
                >
                  <LuX className="h-7 w-7" aria-hidden="true" />
                </button>
              </div>

              {/* Liens de navigation */}
              <ul className="mt-10 flex flex-col gap-6">
                {LIENS.map((lien) => (
                  <motion.li key={lien.key} variants={ITEM_HAUT}>
                    <a
                      href={`#${lien.id}`}
                      onClick={(e) => allerSection(e, lien.id)}
                      className={`flex items-center gap-3 font-serif text-2xl ${
                        actif === lien.id ? "italic text-deep" : "text-ink"
                      }`}
                    >
                      {t.nav[lien.key]}
                      {/* Petite étoile sur la section visible */}
                      {actif === lien.id && (
                        <PiSparkleFill
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-medium"
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Bouton "Me contacter" : dans la barre dès sm, donc ici seulement en dessous */}
              <motion.div variants={ITEM_HAUT} className="mt-8 sm:hidden">
                <a
                  href="#contact"
                  onClick={(e) => allerSection(e, "contact")}
                  className="inline-block bg-deep px-5 py-2 font-semibold text-light shadow-[4px_4px_0_var(--color-medium)]"
                >
                  {t.nav.contact}
                </a>
              </motion.div>

              {/* Contacts : mt-auto les pousse en bas du tiroir */}
              <div className="mt-auto border-t border-lavender pt-6">
                <ul className="flex flex-col gap-4">
                  {CONTACTS.map(({ key, icone: Icone, href }) => (
                    <motion.li key={key} variants={ITEM_HAUT}>
                      <a
                        href={href}
                        {...(href.startsWith("mailto:")
                          ? {}
                          : { target: "_blank", rel: "noreferrer" })}
                        className="flex items-center gap-4 font-serif text-lg text-ink transition-colors hover:text-deep"
                      >
                        <Icone
                          aria-hidden="true"
                          className="h-6 w-6 shrink-0 text-deep"
                        />
                        {t.contact[key]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
