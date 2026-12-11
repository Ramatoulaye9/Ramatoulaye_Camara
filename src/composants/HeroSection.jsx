// Section d'accueil : texte à gauche, illustration de Ramatoulaye à droite (empilés sur mobile).
// Tous les textes viennent de fr.json / en.json via useLang() (clé "hero").
//
// ANIMATIONS (elles se jouent au chargement, et rejouent quand on remonte sur le Hero) :
// - Texte : note manuscrite qui s'écrit, titre mot à mot, puis paragraphe, boutons,
//   technologies et signature en cascade.
// - Illustration : l'arche se dévoile du bas vers le haut, l'avatar apparaît puis flotte en boucle,
//   et les annotations arrivent DANS L'ORDRE de l'histoire : croquis → prototype → code → site vivant.
// - Les étoiles scintillent et bougent légèrement avec la souris (grand écran seulement).
// - L'avatar défile plus lentement que la page (parallaxe).
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { PiSparkleFill, PiArrowBendRightDownBold } from "react-icons/pi";
import { useLang } from "../i18n/LangContext";
import AvatarHero from "../assets/AvatarHero.png";
import Code from "../assets/Code.png";
import WebsiteElement from "../assets/WebsiteElement.png";
import Imaginer from "../assets/Imaginer.png";
import Concevoir from "../assets/Concevoir.png";
import DonnerVie from "../assets/DonnerVie.png";
import Croquis from "../assets/croquisDabord.svg"
import {
  EASE,
  ITEM_HAUT,
  SPRING_REBOND,
  VIEWPORT,
  liste,
} from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Reveal from "../animations/Reveal";
import Magnetic from "../animations/Magnetic";
import Parallax from "../animations/Parallax";
import useIsDesktop from "../animations/useIsDesktop";

// Les technologies ne changent pas selon la langue : on les garde ici, pas dans les JSON.
const TECHNOLOGIES = [
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Figma",
];

// ---------- Variantes d'animation de la colonne illustration ----------
// Chaque élément a un état "hidden" (départ) et "visible" (arrivée), avec son propre délai (en secondes)
// pour que tout s'enchaîne dans le bon ordre.

// Le conteneur ne fait que transmettre hidden/visible à ses enfants
const COLONNE = { hidden: {}, visible: {} };

// L'arche se dévoile de bas en haut (clip-path), puis ne coupe plus rien (valeurs négatives)
const ARCHE = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 40 },
  visible: {
    clipPath: "inset(-50% -50% -50% -50%)",
    y: 0,
    transition: { duration: 1.1, ease: EASE, delay: 0.3 },
  },
};

// L'avatar apparaît juste après l'arche
const AVATAR = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: EASE, delay: 0.7 },
  },
};

// Une annotation manuscrite "pop" avec un rebond, après "delai" secondes
const note = (delai) => ({
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { ...SPRING_REBOND, delay: delai },
  },
});

// Une étoile décorative arrive en grossissant
const ETOILE_ENTREE = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { ...SPRING_REBOND, delay: 1.1 },
  },
};

// Petite étoile à 4 branches utilisée dans la liste des technologies : elle tourne lentement.
const Sparkle = ({ className = "" }) => (
  <motion.span
    aria-hidden="true"
    className={`inline-block ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
  >
    <PiSparkleFill className="h-full w-full" />
  </motion.span>
);

// Étoile décorative posée autour de l'illustration.
// - scintille en boucle (grossit, tourne et s'estompe légèrement)
// - suit un peu la souris : mx / my = position de la souris (de -0.5 à 0.5), profondeur = amplitude
// className doit contenir la position (absolute…), la taille (h-/w-) et la couleur (text-…).
const Etoile = ({ className = "", mx, my, profondeur = 20, delai = 0 }) => {
  const x = useTransform(mx, (v) => v * profondeur);
  const y = useTransform(my, (v) => v * profondeur);

  return (
    <motion.span
      aria-hidden="true"
      className={`absolute ${className}`}
      style={{ x, y }}
      variants={ETOILE_ENTREE}
    >
      <motion.span
        className="block h-full w-full"
        animate={{ scale: [1, 1.35, 1], rotate: [0, 25, 0], opacity: [1, 0.65, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: delai }}
      >
        <PiSparkleFill className="h-full w-full" />
      </motion.span>
    </motion.span>
  );
};

// Flèche courbe décorative. Par défaut elle pointe vers le bas à droite.
// On change son sens avec rotate-*, -scale-x-100 (miroir), etc.
const Arrow = ({ className = "" }) => (
  <PiArrowBendRightDownBold aria-hidden="true" className={className} />
);

const Marquee = ({ children, duration = 14, className = "" }) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      className="flex w-max"
      animate={{ x: "-50%" }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <div className="flex shrink-0 items-center pr-8">{children}</div>
      <div className="flex shrink-0 items-center pr-8">{children}</div>
    </motion.div>
  </div>
);

const HeroSection = () => {
  // t = tous les textes de la langue courante (voir i18n/LangContext.jsx)
  const { t } = useLang();
  const desktop = useIsDesktop();

  // ----- Souris : position relative dans la colonne illustration, lissée par des ressorts -----
  const sourisX = useMotionValue(0);
  const sourisY = useMotionValue(0);
  const mx = useSpring(sourisX, { stiffness: 60, damping: 15 });
  const my = useSpring(sourisY, { stiffness: 60, damping: 15 });

  const bougerSouris = (e) => {
    if (!desktop) return; // pas d'effet souris sur téléphone/tablette
    const rect = e.currentTarget.getBoundingClientRect();
    sourisX.set((e.clientX - rect.left) / rect.width - 0.5);
    sourisY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const quitterSouris = () => {
    sourisX.set(0);
    sourisY.set(0);
  };

  return (
    // id="accueil" : permet à la Navbar de savoir qu'on est tout en haut.
    // overflow-hidden : les décorations qui dépassent ne créent pas de barre de défilement horizontale
    <section id="accueil" className="overflow-hidden bg-light">
      {/* Mobile : colonnes empilées (flex-col). À partir de lg : côte à côte (lg:flex-row) */}
      <div className="flex flex-col items-center gap-8 px-5 py-8 sm:px-10 sm:flex-row sm:justify-between xl:px-20">
        {/* ---------- COLONNE GAUCHE : le texte ---------- */}
        <div className="order-2 w-full max-w-xl min-w-0 sm:order-1 sm:w-1/2 xl:w-auto">
          {/* Petit mot d'accueil manuscrit qui s'écrit */}
          <HandNote delay={0.1} className="text-deep">
            {t.hero.greeting}
          </HandNote>

          {/* Le seul h1 de la page. text-display = taille responsive définie dans index.css.
              Chaque mot monte depuis un masque. Le mot mis en valeur a un trait ondulé violet
              (CSS pur) : il est posé sur chaque mot car text-decoration ne passe pas dans un inline-block. */}
          <AnimatedTitle
            as="h1"
            delay={0.25}
            before={t.hero.titleBefore}
            accent={t.hero.titleAccent}
            after={t.hero.titleAfter}
            className="mt-4 font-serif text-display font-medium text-ink md:text-[clamp(2.25rem,4vw,3.75rem)]"
            accentWordClass="underline decoration-medium decoration-wavy decoration-[3px] underline-offset-10"
          />

          {/* Illustration mobile : placée entre le titre et la description. */}
          <motion.div
            variants={COLONNE}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="relative mt-8 w-full max-w-md pb-20 sm:hidden"
          >
            <Etoile mx={mx} my={my} profondeur={18} className="-left-2 top-6 h-6 w-6 text-deep" />
            <Etoile mx={mx} my={my} profondeur={12} delai={0.6} className="right-1 -top-2 h-4 w-4 text-medium" />
            <Etoile mx={mx} my={my} profondeur={-16} delai={1.1} className="-right-2 top-1/2 h-7 w-7 text-deep" />
            <Etoile mx={mx} my={my} profondeur={-12} delai={1.6} className="-left-2 bottom-32 h-5 w-5 text-medium" />

            <motion.div variants={ARCHE} className="relative rounded-t-full bg-lavender pt-16">
              <motion.div variants={note(1.0)} className="absolute right-3/5 top-1 -rotate-6">
                <p className="font-hand text-note text-deep">{t.hero.notes.code}</p>
                <img src={Code} alt="" />
              </motion.div>
              <motion.div variants={note(1.25)} className="absolute left-2/4 top-1 rotate-3">
                <div className="flex items-end gap-1 text-deep">
                  <Arrow className="h-6 w-9 -scale-x-100" />
                  <p className="font-hand text-note">{t.hero.notes.site}</p>
                </div>
                <img src={WebsiteElement} alt="" />
              </motion.div>
              <motion.div variants={AVATAR}>
                <Parallax distance={35}>
                  <motion.img
                    src={AvatarHero}
                    alt={t.hero.avatarAlt}
                    className="h-auto w-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </Parallax>
              </motion.div>
            </motion.div>

            <motion.div variants={note(1.55)} className="absolute bottom-9 left-0 flex -rotate-6 items-end gap-2 text-deep">
              <Arrow className="h-7 w-9 rotate-180" />
              <p className="font-hand text-note">{t.hero.notes.sketch}</p>
            </motion.div>
            <motion.div variants={note(1.85)} className="absolute bottom-0 right-0 flex -rotate-3 items-end gap-2 text-deep">
              <Arrow className="h-7 w-9 rotate-180" />
              <p className="font-hand text-note">{t.hero.notes.prototype}</p>
            </motion.div>

            <motion.img
              src={Croquis}
              alt=""
              aria-hidden="true"
              draggable={false}
              variants={note(1.45)}
              className="pointer-events-none absolute left-[-3%] bottom-20 z-10 h-auto w-[20%]"
            />
          </motion.div>

          <Reveal delay={0.7}>
            <p className="mt-8 max-w-lg text-lead text-ink md:text-lg xl:text-lead">
              {t.hero.description}
            </p>
          </Reveal>

          {/* Boutons : l'un plein avec une ombre décalée, l'autre juste souligné */}
          <Reveal delay={0.85} className="mt-10 flex flex-nowrap items-center gap-3 sm:gap-8">
            {/* Magnetic : le bouton est attiré par le curseur. whileHover/whileTap : il se soulève puis s'enfonce.
                L'ombre décalée grandit au survol (transition CSS, car elle utilise une variable de couleur). */}
            <Magnetic>
              <motion.a
                href="#projets"
                whileHover={{ y: -3 }}
                whileTap={{ y: 3, scale: 0.97 }}
                className="block bg-deep px-3 py-3 text-center text-sm font-semibold text-light shadow-[4px_4px_0_var(--color-medium)] transition-shadow sm:px-5 sm:py-3 sm:text-sm md:px-6 xl:px-7 xl:py-4 xl:text-base xl:shadow-[6px_6px_0_var(--color-medium)]"
              >
                {t.hero.ctaPrimary}
              </motion.a>
            </Magnetic>
            <motion.a
              href="#contact"
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.96 }}
              className="whitespace-nowrap border-b-2 border-deep pb-1 text-sm font-semibold text-ink sm:text-sm xl:text-base"
            >
              {t.hero.ctaSecondary}
            </motion.a>
          </Reveal>

          {/* Technologies : ligne fixe à partir de lg, slide continu en dessous. */}
          <div className="mt-12 hidden lg:block" style={{ containerType: "inline-size" }}>
            <motion.ul
              variants={liste(0.07, 1.0)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="flex w-full min-w-0 flex-nowrap items-center justify-between whitespace-nowrap text-deep"
              style={{ fontSize: "clamp(10px, 2.4cqw, 13px)" }}
            >
              {TECHNOLOGIES.map((tech, i) => (
                <motion.li key={tech} variants={ITEM_HAUT} className="flex items-center gap-[0.55em] whitespace-nowrap">
                  {tech}
                  {i < TECHNOLOGIES.length - 1 && <Sparkle className="h-[0.75em] w-[0.75em] shrink-0 text-medium" />}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <Marquee duration={14} className="mt-10 lg:hidden">
            <div className="flex items-center gap-4 whitespace-nowrap text-eyebrow text-deep">
              {TECHNOLOGIES.map((tech, i) => (
                <span key={tech} className="flex items-center gap-4 whitespace-nowrap">
                  {tech}
                  {i < TECHNOLOGIES.length - 1 && <Sparkle className="h-3 w-3 shrink-0 text-medium" />}
                </span>
              ))}
            </div>
          </Marquee>

          {/* Signature : ligne fixe à partir de lg, slide continu en dessous. */}
          <div className="mt-12 hidden lg:block" style={{ containerType: "inline-size" }}>
            <motion.p
              variants={liste(0.4, 1.5)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="flex w-full min-w-0 flex-nowrap items-center justify-between whitespace-nowrap font-serif italic text-deep"
              style={{ fontSize: "clamp(11px, 4.2cqw, 24px)" }}
            >
              {t.hero.signature.map((mot, i) => (
                <motion.span key={mot} variants={ITEM_HAUT} className="flex items-center gap-[0.35em] whitespace-nowrap">
                  <img src={SIGNATURE_IMAGES[i]} alt="" aria-hidden="true" className="h-[1.1em] w-[1.1em] shrink-0 object-contain" />
                  <span>{mot}</span>
                  {i < t.hero.signature.length - 1 && <span aria-hidden="true" className="ml-[0.15em] text-medium">→</span>}
                </motion.span>
              ))}
            </motion.p>
          </div>

          <Marquee duration={12} className="mt-12 lg:hidden">
            <div className="flex items-center gap-3 whitespace-nowrap font-serif text-2xl italic text-deep">
              {t.hero.signature.map((mot, i) => (
                <span key={mot} className="flex items-center gap-3 whitespace-nowrap">
                  <img src={SIGNATURE_IMAGES[i]} alt="" aria-hidden="true" className="h-9 w-9 shrink-0 object-contain" />
                  <span>{mot}</span>
                  {i < t.hero.signature.length - 1 && <span aria-hidden="true" className="text-medium">→</span>}
                </span>
              ))}
            </div>
          </Marquee>
        </div>

        {/* ---------- COLONNE DROITE : l'illustration ---------- */}
        {/* relative : tout ce qui est "absolute" à l'intérieur se place par rapport à cette colonne.
            pb-16 : on garde de la place en bas pour les annotations.
            Les événements souris alimentent le mouvement des étoiles. */}
        <motion.div
          variants={COLONNE}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onPointerMove={bougerSouris}
          onPointerLeave={quitterSouris}
          className="relative order-2 hidden w-full pb-16 sm:order-2 sm:block sm:w-1/2 sm:max-w-md xl:w-lg xl:max-w-lg xl:shrink-0"
        >
          {/* Étoiles décoratives (positions à ajuster à l'œil).
              Celles qui dépassent sur les côtés sont cachées sur mobile (hidden sm:block). */}
          <Etoile mx={mx} my={my} profondeur={34} className="-left-8 top-6 hidden h-8 w-8 text-deep sm:block" />
          <Etoile mx={mx} my={my} profondeur={18} delai={0.6} className="right-2 -top-2 h-5 w-5 text-medium" />
          <Etoile mx={mx} my={my} profondeur={-28} delai={1.1} className="-right-4 top-1/2 hidden h-9 w-9 text-deep sm:block" />
          <Etoile mx={mx} my={my} profondeur={-20} delai={1.6} className="-left-10 bottom-32 hidden h-6 w-6 text-medium sm:block" />

          {/* L'arche : rounded-t-full = haut très arrondi. Elle se dévoile de bas en haut. */}
          <motion.div
            variants={ARCHE}
            className="relative rounded-t-full bg-lavender pt-24"
          >
            {/* "et du code" : le conteneur est incliné vers la gauche (-rotate-6) */}
            <motion.div
              variants={note(1.0)}
              className="absolute right-3/5 top-1 -rotate-6"
            >
              <p className="font-hand text-note text-deep">{t.hero.notes.code}</p>
              <img src={Code} alt="" />
            </motion.div>

            {/* "un site vivant !" : légèrement incliné vers la droite (rotate-3), flèche à gauche du texte */}
            <motion.div
              variants={note(1.25)}
              className="absolute left-2/4 top-1 rotate-3"
            >
              <div className="flex items-end gap-1 text-deep">
                <Arrow className="h-6 w-9 -scale-x-100" />
                <p className="font-hand text-note">{t.hero.notes.site}</p>
              </div>
              <img src={WebsiteElement} alt="" />
            </motion.div>

            {/* Illustration principale : apparaît, défile en parallaxe, et flotte doucement.
                Trois couches pour ne pas mélanger les mouvements : apparition → parallaxe → flottement. */}
            <motion.div variants={AVATAR}>
              <Parallax distance={35}>
                <motion.img
                  src={AvatarHero}
                  alt={t.hero.avatarAlt}
                  className="h-auto w-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </Parallax>
            </motion.div>
          </motion.div>

          <motion.img
            src={Croquis}
            alt=""
            aria-hidden="true"
            draggable={false}
            variants={note(1.45)}
            className="pointer-events-none absolute left-[-4%] bottom-16 z-10 h-auto w-[18%]"
          />

          {/* Annotations du bas : positionnées par rapport à la colonne.
              Elles arrivent après le reste : d'abord le croquis, puis le prototype. */}
          <motion.div
            variants={note(1.55)}
            className="absolute bottom-2 left-0 flex -rotate-6 items-end gap-2 text-deep"
          >
            <Arrow className="h-8 w-10 rotate-180" />
            <p className="font-hand text-note">{t.hero.notes.sketch}</p>
          </motion.div>

          <motion.div
            variants={note(1.85)}
            className="absolute bottom-0 right-0 flex -rotate-3 items-end gap-2 text-deep"
          >
            <Arrow className="h-8 w-10 rotate-180" />
            <p className="font-hand text-note">{t.hero.notes.prototype}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SIGNATURE_IMAGES = [Imaginer, Concevoir, DonnerVie];

export default HeroSection;
