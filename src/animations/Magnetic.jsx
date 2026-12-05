// Magnetic : le contenu est légèrement "attiré" par le curseur quand on s'en approche,
// puis revient en place avec un ressort. Idéal pour les gros boutons.
// Désactivé sur téléphone/tablette (useIsDesktop).
// Usage : <Magnetic><a href="#contact">Me contacter</a></Magnetic>
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import useIsDesktop from "./useIsDesktop";

const Magnetic = ({ children, force = 0.35, className = "" }) => {
  const ref = useRef(null);
  const desktop = useIsDesktop();

  // x et y = déplacement voulu ; sx et sy = même chose mais lissé par un ressort
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  // À chaque mouvement de souris : distance entre le curseur et le centre de l'élément × force
  const deplacer = (e) => {
    if (!desktop || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * force);
    y.set((e.clientY - (rect.top + rect.height / 2)) * force);
  };

  // Quand la souris part, on revient au centre
  const relacher = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={deplacer}
      onPointerLeave={relacher}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
