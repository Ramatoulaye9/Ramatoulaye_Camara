// ScrollWords : un paragraphe dont les mots "s'allument" un à un à mesure qu'on le fait défiler
// (effet "lecture"). Les mots non lus sont atténués, les lus sont à pleine opacité.
// Ça marche dans les deux sens : en remontant, les mots se re-éteignent.
// Usage : <ScrollWords text={paragraphe} className="text-lead" />
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// Un mot : son opacité dépend de la progression du paragraphe entre "debut" et "fin"
const Mot = ({ mot, progress, debut, fin }) => {
  const opacity = useTransform(progress, [debut, fin], [0.25, 1]);
  return (
    <motion.span style={{ opacity }}>
      {mot}
      {" "}
    </motion.span>
  );
};

const ScrollWords = ({ text, className = "" }) => {
  const ref = useRef(null);

  // Progression de 0 à 1 :
  // - 0 quand le haut du paragraphe entre par le bas de l'écran ("start 1")
  // - 1 quand le BAS du paragraphe atteint 90 % de la hauteur de l'écran ("end 0.9").
  // Autrement dit, dès que le paragraphe est entièrement visible, tous ses mots sont allumés :
  // on n'a pas besoin de défiler plus loin pour finir la lecture.
  // (Avant, la fin était fixée à 60 % : sur un écran où la section tient en entier, il fallait
  // continuer à descendre pour que les derniers mots s'allument.)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1", "end 0.9"],
  });

  const mots = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {mots.map((mot, i) => (
        <Mot
          key={i}
          mot={mot}
          progress={scrollYProgress}
          // chaque mot occupe une tranche égale de la progression
          debut={i / mots.length}
          fin={(i + 1) / mots.length}
        />
      ))}
    </p>
  );
};

export default ScrollWords;
