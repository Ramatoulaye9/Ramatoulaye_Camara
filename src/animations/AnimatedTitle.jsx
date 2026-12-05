// AnimatedTitle : un titre dont chaque mot "monte" depuis un masque, l'un après l'autre.
// Il remplace le bloc répété  {titleBefore}<em>{titleAccent}</em>{titleAfter}  des sections.
// Le mot mis en valeur (accent) arrive avec un petit rebond.
// Usage :
//   <AnimatedTitle as="h2" before={t.works.titleBefore} accent={t.works.titleAccent}
//                  after={t.works.titleAfter} className="mt-4 font-serif text-display …" />
// accentClass     : classes de l'<em> (couleur de l'accent)
// accentWordClass : classes appliquées à chaque MOT de l'accent (ex. le soulignement ondulé :
//                   text-decoration ne traverse pas les blocs "inline-block", donc on le met sur le mot)
import { motion } from "motion/react";
import { EASE, SPRING_REBOND, VIEWPORT } from "./config";

// Balises de titre animables (créées une seule fois)
const BALISES = { h1: motion.h1, h2: motion.h2 };

// Découpe un texte en mots et note s'il commençait/finissait par un espace
// (utile pour savoir s'il faut un espace entre "before", "accent" et "after").
const decouper = (texte, accent) => ({
  mots: texte.trim().split(/\s+/).filter(Boolean),
  accent,
  debut: /^\s/.test(texte),
  fin: /\s$/.test(texte),
});

// Variantes d'un mot normal et d'un mot d'accent (le masque cache ce qui est en dessous)
const MOT = {
  hidden: { y: "115%" },
  visible: { y: 0, transition: { duration: 0.75, ease: EASE } },
};
const MOT_ACCENT = {
  hidden: { y: "115%", rotate: 6 },
  visible: { y: 0, rotate: 0, transition: SPRING_REBOND },
};

const AnimatedTitle = ({
  as = "h2",
  before = "",
  accent = "",
  after = "",
  delay = 0,
  className = "",
  accentClass = "text-deep",
  accentWordClass = "",
}) => {
  const Balise = BALISES[as];

  // On aplatit les trois morceaux en une seule liste de mots, avec "faut-il un espace avant ?"
  const segments = [
    decouper(before, false),
    decouper(accent, true),
    decouper(after, false),
  ];
  const mots = [];
  let precedentFin = false; // le morceau précédent finissait-il par un espace ?
  let dejaUnMot = false;
  segments.forEach((seg) => {
    seg.mots.forEach((mot, i) => {
      mots.push({
        mot,
        accent: seg.accent,
        // espace avant ce mot : toujours à l'intérieur d'un morceau,
        // et entre deux morceaux seulement si l'un des deux en avait un
        espace: dejaUnMot && (i > 0 || precedentFin || seg.debut),
      });
      dejaUnMot = true;
    });
    if (seg.mots.length) precedentFin = seg.fin;
  });

  return (
    <Balise
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      // staggerChildren : chaque mot démarre un peu après le précédent
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.075, delayChildren: delay } },
      }}
    >
      {mots.map((m, i) => {
        // Le masque : bloc qui coupe ce qui dépasse. Les marges négatives compensent le
        // remplissage ajouté pour ne pas rogner les hampes (h, p, j…) et l'italique.
        const mot = (
          <span className="inline-block overflow-hidden pb-[0.25em] pr-[0.1em] pt-[0.15em] mb-[-0.25em] mr-[-0.1em] mt-[-0.15em] align-bottom">
            <motion.span
              className={`inline-block ${m.accent ? accentWordClass : ""}`}
              variants={m.accent ? MOT_ACCENT : MOT}
            >
              {m.mot}
            </motion.span>
          </span>
        );
        return (
          <span key={i}>
            {m.espace && " "}
            {m.accent ? <em className={accentClass}>{mot}</em> : mot}
          </span>
        );
      })}
    </Balise>
  );
};

export default AnimatedTitle;
