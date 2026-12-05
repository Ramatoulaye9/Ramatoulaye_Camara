// LettersReveal : un mot dont les lettres montent une par une depuis un masque.
// Pour les très grands mots (JavaScript, React). Le mot complet est aussi écrit en
// "sr-only" (invisible, mais lu par les lecteurs d'écran), les lettres isolées sont masquées.
// Usage : <LettersReveal text="React" className="font-serif …" delay={0.3} />
import { motion } from "motion/react";
import { SPRING_DOUX, VIEWPORT } from "./config";

const LETTRE = {
  hidden: { y: "110%", rotate: 8 },
  visible: { y: 0, rotate: 0, transition: SPRING_DOUX },
};

const LettersReveal = ({ text, className = "", delay = 0 }) => (
  <motion.span
    // Le masque coupe les lettres tant qu'elles sont en dessous ; marges négatives = pas de rognage
    className={`inline-block overflow-hidden pb-[0.2em] pr-[0.1em] mb-[-0.2em] mr-[-0.1em] align-bottom ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT}
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: 0.045, delayChildren: delay } },
    }}
  >
    <span className="sr-only">{text}</span>
    {[...text].map((lettre, i) => (
      <motion.span
        key={i}
        aria-hidden="true"
        className="inline-block"
        variants={LETTRE}
      >
        {/* On remplace l'espace par une espace insécable (code unicode 00A0), car un espace normal serait ignoré dans un inline-block */}
        {lettre === " " ? " " : lettre}
      </motion.span>
    ))}
  </motion.span>
);

export default LettersReveal;
