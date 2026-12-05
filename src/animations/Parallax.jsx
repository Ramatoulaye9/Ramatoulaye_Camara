// Parallax : son contenu bouge un peu plus lentement (ou plus vite) que le défilement de la page,
// ce qui donne une impression de profondeur.
// Usage :
//   <Parallax distance={40}> …contenu… </Parallax>
// distance = déplacement maximal en pixels : le contenu va de +distance à -distance
//            pendant qu'il traverse l'écran (mettre une valeur négative pour inverser).
// Sur mobile/tablette (pas de souris), l'effet est coupé : le contenu reste immobile.
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import useIsDesktop from "./useIsDesktop";

const Parallax = ({ distance = 40, className = "", children }) => {
  const ref = useRef(null);
  const desktop = useIsDesktop();

  // scrollYProgress va de 0 (l'élément entre par le bas de l'écran) à 1 (il sort par le haut)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    desktop ? [distance, -distance] : [0, 0],
  );

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

export default Parallax;
