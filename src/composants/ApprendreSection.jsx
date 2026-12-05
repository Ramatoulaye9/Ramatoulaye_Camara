// Section "Toujours apprendre, toujours évoluer" : fond violet foncé, texte à gauche,
// carte "En ce moment, j'explore" à droite.
// Textes : fr.json / en.json, clé "learning".
//
// ANIMATIONS
// - Les paragraphes s'ÉCLAIRENT mot à mot pendant qu'on défile (et se rééteignent en remontant).
// - La carte arrive en pivotant avec un ressort ; ses puces s'allument l'une après l'autre.
// - Le cercle décoratif se déplace en parallaxe.
import { motion } from "motion/react";
import { PiSparkleFill } from "react-icons/pi";
import { useLang } from "../i18n/LangContext";
import { ITEM_HAUT, SPRING_REBOND, VIEWPORT } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Parallax from "../animations/Parallax";
import ScrollWords from "../animations/ScrollWords";

// La carte : elle tombe en pivotant, puis fait apparaître ses éléments l'un après l'autre
// (staggerChildren) après une petite attente (delayChildren).
const CARTE = {
  hidden: { opacity: 0, rotate: 10, y: 70, scale: 0.9 },
  visible: {
    opacity: 1,
    rotate: -2, // l'inclinaison finale : la carte est posée un peu de travers
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 13,
      staggerChildren: 0.2,
      delayChildren: 0.5,
    },
  },
};

// La petite étoile d'une puce "s'allume" : elle grossit en tournant
const ETOILE = {
  hidden: { scale: 0, rotate: -90 },
  visible: { scale: 1, rotate: 0, transition: SPRING_REBOND },
};

const ApprendreSection = () => {
  const { t } = useLang();
  const l = t.learning;

  return (
    // id="apprendre" (pas de lien dans la Navbar, mais pratique pour un lien direct).
    // bg-deep + text-light : section sombre, comme "Mon Portfolio" dans les réalisations.
    <section
      id="apprendre"
      className="overflow-hidden bg-deep px-5 py-12 text-light sm:px-10 md:py-20 lg:px-20"
    >
      {/* Mobile : texte au-dessus de la carte. À partir de lg : côte à côte */}
      <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:gap-20">
        {/* ---------- COLONNE GAUCHE : titre et paragraphes ---------- */}
        <div className="lg:w-3/5">
          {/* text-medium (violet clair) reste lisible sur fond foncé */}
          <HandNote className="text-medium">{l.note}</HandNote>
          <AnimatedTitle
            before={l.titleBefore}
            accent={l.titleAccent}
            after={l.titleAfter}
            accentClass="text-medium"
            className="mt-4 font-serif text-display font-medium"
          />
          {/* Chaque paragraphe s'éclaire mot à mot selon le défilement */}
          <div className="mt-8 flex max-w-xl flex-col gap-4">
            {l.paragraphs.map((p) => (
              <ScrollWords key={p} text={p} className="text-lead" />
            ))}
          </div>
        </div>

        {/* ---------- COLONNE DROITE : la carte "j'explore" ---------- */}
        <div className="relative lg:w-2/5">
          {/* Cercle décoratif derrière la carte : il dérive en sens inverse du défilement */}
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 h-44 w-44"
          >
            <Parallax distance={50} className="h-full w-full rounded-full bg-medium/40" />
          </div>

          {/* La carte pivote en arrivant. Ses éléments héritent de hidden/visible. */}
          <motion.div
            variants={CARTE}
            initial="hidden"
            whileInView="visible"
            viewport={{ ...VIEWPORT, amount: 0.3 }}
            className="relative bg-lavender p-8 text-ink shadow-[8px_8px_0_var(--color-medium)]"
          >
            <motion.p variants={ITEM_HAUT} className="font-hand text-note text-deep">
              {l.cardTitle}
            </motion.p>
            <ul className="mt-4 flex flex-col gap-3">
              {l.cardItems.map((item) => (
                <motion.li key={item} variants={ITEM_HAUT} className="flex gap-3">
                  <motion.span variants={ETOILE} className="mt-1.5 h-3 w-3 shrink-0 text-deep">
                    <PiSparkleFill aria-hidden="true" className="h-full w-full" />
                  </motion.span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ApprendreSection;
