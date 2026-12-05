// Reveal : fait apparaître son contenu quand il entre dans l'écran, et rejoue
// l'animation à chaque passage (en descendant comme en remontant).
// Usage :
//   <Reveal variant="gauche" delay={0.2}>…contenu…</Reveal>
// variant : "haut" | "gauche" | "droite" | "zoom" | "rideau" | "pop"
// delay   : attente en secondes (pour échelonner plusieurs éléments)
// as      : balise HTML ("div" par défaut, ou "span", "li", "p", "article")
// amount  : part visible nécessaire pour déclencher (baisser pour les grands blocs)
import { motion } from "motion/react";
import { EASE, SPRING_REBOND, VIEWPORT } from "./config";

// Les mouvements possibles : état de départ (hidden) → état final (visible)
const VARIANTES = {
  haut: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  gauche: {
    hidden: { opacity: 0, x: -70 },
    visible: { opacity: 1, x: 0 },
  },
  droite: {
    hidden: { opacity: 0, x: 70 },
    visible: { opacity: 1, x: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  },
  // "rideau" : le contenu se dévoile de gauche à droite (clip-path).
  // L'état final est légèrement plus grand que l'élément (-5 %) pour ne pas rogner les ombres.
  rideau: {
    hidden: { clipPath: "inset(0% 100% 0% 0%)" },
    visible: { clipPath: "inset(-5% -5% -5% -5%)" },
  },
  // "pop" : grossit avec un petit rebond
  pop: {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1 },
  },
};

// Balises animables autorisées (créées une seule fois, hors du composant)
const BALISES = {
  div: motion.div,
  span: motion.span,
  li: motion.li,
  p: motion.p,
  article: motion.article,
};

const Reveal = ({
  variant = "haut",
  delay = 0,
  as = "div",
  amount = VIEWPORT.amount,
  // margin : zone ignorée en haut/bas de l'écran avant de déclencher. Mettre "0px" pour un
  // élément tout en bas de la page (footer) : il ne peut pas remonter plus haut que le bas de l'écran.
  margin = VIEWPORT.margin,
  className = "",
  children,
  ...reste
}) => {
  const Balise = BALISES[as];

  // "rideau" : cas particulier. Un élément entièrement masqué par clip-path est considéré
  // "invisible" par le navigateur, qui ne déclencherait donc jamais l'animation.
  // On sépare : l'élément extérieur (jamais masqué) détecte l'arrivée à l'écran,
  // l'élément intérieur est celui qui se dévoile.
  if (variant === "rideau") {
    return (
      <Balise
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ ...VIEWPORT, amount, margin }}
        variants={{ hidden: {}, visible: {} }}
        {...reste}
      >
        <motion.div
          variants={VARIANTES.rideau}
          transition={{ duration: 0.95, ease: EASE, delay }}
        >
          {children}
        </motion.div>
      </Balise>
    );
  }

  return (
    <Balise
      className={className}
      variants={VARIANTES[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...VIEWPORT, amount, margin }}
      // "pop" utilise un ressort (rebond), les autres une courbe douce
      transition={
        variant === "pop"
          ? { ...SPRING_REBOND, delay }
          : { duration: 0.85, ease: EASE, delay }
      }
      {...reste}
    >
      {children}
    </Balise>
  );
};

export default Reveal;
