// HandNote : une note manuscrite qui "s'écrit" de gauche à droite quand elle apparaît.
// Elle utilise déjà la police manuscrite et la taille text-note ; on ajoute seulement
// la couleur et le placement via className.
// Usage : <HandNote className="text-deep">{t.works.note}</HandNote>
//
// IMPORTANT : deux éléments imbriqués.
// - Le <p> (extérieur) n'est jamais masqué : c'est lui que le navigateur surveille pour savoir
//   s'il est à l'écran. Un élément entièrement masqué par clip-path est considéré "invisible"
//   par le navigateur, et l'animation ne se déclencherait jamais.
// - Le <span> (intérieur) est celui qui est masqué puis dévoilé.
import { motion } from "motion/react";
import { EASE, VIEWPORT } from "./config";

const ECRITURE = {
  // clip-path : on cache tout sauf une bande qui s'élargit vers la droite (effet d'écriture).
  // Les valeurs négatives en haut/bas laissent dépasser les hampes de l'écriture manuscrite.
  hidden: { clipPath: "inset(-30% 100% -30% -5%)", opacity: 0 },
  visible: { clipPath: "inset(-30% -5% -30% -5%)", opacity: 1 },
};

// margin : zone ignorée en haut/bas de l'écran avant de déclencher. Mettre "0px" pour une note
// placée tout en bas de la page (footer), qui ne peut pas remonter plus haut que le bas de l'écran.
const HandNote = ({ children, delay = 0, className = "", margin = VIEWPORT.margin }) => (
  <motion.p
    className={`font-hand text-note ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ ...VIEWPORT, margin }}
    // Le <p> lui-même ne bouge pas : il transmet seulement hidden/visible à son enfant
    variants={{ hidden: {}, visible: {} }}
  >
    <motion.span
      variants={ECRITURE}
      transition={{ duration: 1.1, ease: EASE, delay }}
      className="inline-block"
    >
      {children}
    </motion.span>
  </motion.p>
);

export default HandNote;
