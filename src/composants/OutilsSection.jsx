// Section "Ma boîte à outils" : les technologies regroupées par famille.
// Les noms d'outils ne changent pas selon la langue : ils sont dans les tableaux ci-dessous.
// Les titres de groupes et de section viennent de fr.json / en.json (clé "toolkit").
//
// ANIMATIONS
// - Titre mot à mot ; "JavaScript" et "React" apparaissent LETTRE par lettre.
// - Figma et Canva arrivent en rebond, puis flottent en continu (à des rythmes différents).
// - Les pastilles (Git, GitHub…) sautent l'une après l'autre ; au survol elles se soulèvent et s'inclinent,
//   au clic elles s'enfoncent.
// - Le petit trait devant chaque titre de groupe se dessine.
import { motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { EASE, ITEM_POP, VIEWPORT, liste } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import LettersReveal from "../animations/LettersReveal";
import Reveal from "../animations/Reveal";

// ---------- Données (modifier ici pour ajouter / retirer un outil) ----------
// Frontend : JavaScript et React sont mis en grand, les autres en petit.
const FRONTEND_PETITS = ["HTML5", "CSS3", "Tailwind CSS"];
// Design
const DESIGN = ["Figma", "Canva"];
// Outils & méthode de travail (affichés en pastilles)
const WORKFLOW = ["Git", "GitHub", "Trello", "Responsive Design"];
// Connaissances en cours d'exploration : une ligne = deux outils liés
const ADDITIONNEL = ["TypeScript / Next.js", "Node.js / Express", "MongoDB / Firebase"];

// Petit titre de groupe (FRONTEND, DESIGN…) avec un trait décoratif devant qui se dessine
const TitreGroupe = ({ children }) => (
  <h3 className="flex items-center gap-3 text-eyebrow text-deep">
    <motion.span
      aria-hidden="true"
      className="h-0.5 w-8 origin-left bg-medium"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE }}
    />
    {children}
  </h3>
);

const OutilsSection = () => {
  const { t } = useLang();
  const groupes = t.toolkit.groups;

  return (
    // id="outils" : cible du lien "Outils" de la Navbar
    <section id="outils" className="px-5 py-12 text-center sm:px-10 sm:py-20 sm:text-left lg:px-20">
      {/* ---------- En-tête de la section ---------- */}
      <HandNote className="text-deep">{t.toolkit.note}</HandNote>
      <AnimatedTitle
        before={t.toolkit.titleBefore}
        accent={t.toolkit.titleAccent}
        after={t.toolkit.titleAfter}
        className="mt-4 max-w-4xl font-serif text-display font-medium text-ink"
      />

      {/* Mobile : une colonne. À partir de md : deux colonnes (Frontend | Design) */}
      <div className="mt-14 grid justify-items-center gap-14 text-center md:grid-cols-2 md:justify-items-stretch md:text-left">
        {/* ---------- FRONTEND : les deux premiers noms en très grand, lettre par lettre ---------- */}
        <div>
          <TitreGroupe>{groupes.frontend}</TitreGroupe>
          {/* clamp() : le mot grandit avec l'écran sans jamais déborder */}
          <p className="mt-4 font-serif text-[clamp(2.75rem,2rem+5vw,5.5rem)] font-medium leading-none text-ink">
            <LettersReveal text="JavaScript" />
          </p>
          <p className="mt-2 font-serif text-[clamp(3.5rem,2.5rem+6vw,7rem)] font-medium italic leading-none text-deep">
            <LettersReveal text="React" delay={0.5} />
          </p>
          {/* Les autres technologies, plus petites : elles glissent l'une après l'autre */}
          <ul className="mt-6 flex flex-wrap justify-center items-center gap-x-8 gap-y-2 font-serif text-2xl text-ink md:justify-start">
            {FRONTEND_PETITS.map((outil, i) => (
              <Reveal key={outil} as="li" delay={0.9 + i * 0.12}>
                {outil}
              </Reveal>
            ))}
          </ul>
        </div>

        {/* ---------- DESIGN : deux cercles (un clair, un foncé) qui flottent ---------- */}
        <div>
          <TitreGroupe>{groupes.design}</TitreGroupe>
          <div className="mt-6 flex items-center justify-center gap-6 md:justify-start">
            {DESIGN.map((outil, i) => (
              // Couche 1 : le cercle arrive en rebond (pop). Couche 2 : il flotte en boucle.
              <Reveal key={outil} variant="pop" delay={0.2 + i * 0.25}>
                <motion.span
                  animate={{ y: [0, i === 0 ? -12 : -9, 0] }}
                  transition={{
                    duration: i === 0 ? 5 : 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.8,
                  }}
                  // 1er cercle : grand et lavande. 2e cercle : plus petit et violet foncé.
                  className={`flex items-center justify-center rounded-full font-serif ${
                    i === 0
                      ? "h-36 w-36 bg-lavender text-3xl text-deep"
                      : "h-28 w-28 bg-deep text-2xl text-light"
                  }`}
                >
                  {outil}
                </motion.span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ---------- OUTILS & WORKFLOW : pastilles avec ombre décalée ---------- */}
        <div>
          <TitreGroupe>{groupes.workflow}</TitreGroupe>
          {/* La liste lance l'apparition des pastilles l'une après l'autre (ressort) */}
          <motion.ul
            variants={liste(0.1, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start"
          >
            {WORKFLOW.map((outil) => (
              <motion.li
                key={outil}
                variants={ITEM_POP}
                // Survol : la pastille se soulève et s'incline. Clic : elle s'enfonce.
                whileHover={{ y: -6, rotate: -3 }}
                whileTap={{ scale: 0.92 }}
                className="cursor-default border-2 border-ink bg-light px-4 py-2 font-semibold shadow-[4px_4px_0_var(--color-medium)]"
              >
                {outil}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- CONNAISSANCES COMPLÉMENTAIRES : ce que j'explore ---------- */}
        <div>
          <TitreGroupe>{groupes.additional}</TitreGroupe>
          <HandNote className="mt-4 text-deep">{t.toolkit.additionalHint}</HandNote>
          <ul className="mt-2 flex flex-col items-center gap-1 font-serif text-2xl text-ink md:items-start">
            {ADDITIONNEL.map((ligne, i) => (
              <Reveal key={ligne} as="li" variant="gauche" delay={0.15 * i}>
                {ligne}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OutilsSection;
