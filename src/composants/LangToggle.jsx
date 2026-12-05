// Bouton de changement de langue FR ⇄ EN.
// Il ne garde aucun état : il lit et modifie la langue partagée (LangContext),
// donc un seul clic change TOUT le site. Placé dans la Navbar.
// Animation : l'étiquette "EN"/"FR" se retourne comme un cadran, et le bouton réagit au survol et au clic.
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { SPRING_VIF } from "../animations/config";

const LangToggle = ({ className = "" }) => {
  const { lang, toggleLang } = useLang();

  // Le bouton affiche la langue VERS laquelle on bascule (en français → "EN").
  const cible = lang === "fr" ? "EN" : "FR";

  return (
    <motion.button
      type="button"
      onClick={toggleLang}
      // aria-label : lu par les lecteurs d'écran, car "EN" seul n'est pas assez clair
      aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
      // whileHover / whileTap : le bouton grossit au survol et s'enfonce au clic
      whileHover={{ scale: 1.08, rotate: -3 }}
      whileTap={{ scale: 0.92 }}
      transition={SPRING_VIF}
      className={`inline-flex overflow-hidden border-2 border-ink px-3 py-1 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-light ${className}`}
    >
      {/* AnimatePresence mode="wait" : l'ancien texte sort (vers le bas) avant que le nouveau entre (par le haut) */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={cible}
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="block"
        >
          {cible}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

export default LangToggle;
