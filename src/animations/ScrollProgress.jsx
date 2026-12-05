// ScrollProgress : fine barre violette qui se remplit en suivant l'avancée de la lecture.
// À placer dans un parent "relative/sticky" (la Navbar) : elle se colle en bas de ce parent.
import { motion, useScroll, useSpring } from "motion/react";

const ScrollProgress = () => {
  // scrollYProgress : 0 en haut de la page, 1 tout en bas
  const { scrollYProgress } = useScroll();
  // useSpring : adoucit le mouvement (la barre "glisse" au lieu de sauter)
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      // origin-left : la barre grandit depuis la gauche
      className="absolute inset-x-0 bottom-0 h-0.75 origin-left bg-deep"
    />
  );
};

export default ScrollProgress;
