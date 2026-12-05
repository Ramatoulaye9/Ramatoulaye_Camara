// Page d'accueil : elle empile les sections dans l'ordre de la maquette.
// Chaque section a un id (#projets, #realise, #parcours, #outils, #apprendre, #contact)
// qui sert de cible aux liens de la Navbar.
import { motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { EASE } from "../animations/config";
import Navbar from "../composants/Navbar";
import HeroSection from "../composants/HeroSection";
import RealisationsSection from "../composants/RealisationsSection";
import DomainesSection from "../composants/DomainesSection";
import ParcoursSection from "../composants/ParcoursSection";
import OutilsSection from "../composants/OutilsSection";
import ApprendreSection from "../composants/ApprendreSection";
import ContactSection from "../composants/ContactSection";
import Footer from "../composants/Footer";

export default function LandingPage() {
  const { lang } = useLang();

  return (
    // id="top" : cible du clic sur le logo de la Navbar
    <div id="top">
      <Navbar />
      {/* key={lang} : quand on change de langue, React "recrée" tout le contenu.
          Résultat : il se refond en douceur et toutes les animations d'entrée rejouent,
          ce qui rend le changement FR ⇄ EN vivant au lieu d'un simple remplacement de texte. */}
      <motion.main
        key={lang}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <HeroSection />
        <RealisationsSection />
        <DomainesSection />
        <ParcoursSection />
        <OutilsSection />
        <ApprendreSection />
        <ContactSection />
      </motion.main>
      <Footer />
    </div>
  );
}
