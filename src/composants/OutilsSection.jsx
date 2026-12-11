// Section "Ma boîte à outils" : les technologies regroupées par famille.
// Les noms d'outils ne changent pas selon la langue : ils sont dans les tableaux ci-dessous.
// Les titres de groupes et de section viennent de fr.json / en.json (clé "toolkit").
//
// ANIMATIONS
// - Titre mot à mot ; "JavaScript" et "React" apparaissent LETTRE par lettre, puis le trait sous React se dessine.
// - Figma et Canva arrivent en rebond, puis flottent en continu (à des rythmes différents).
// - Les pastilles (Git, GitHub…) sautent l'une après l'autre ; au survol elles se soulèvent, au clic elles s'enfoncent.
// - Le petit trait après chaque titre de groupe se dessine.
import { motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { EASE, ITEM_POP, VIEWPORT, liste } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import LettersReveal from "../animations/LettersReveal";
import Reveal from "../animations/Reveal";
import Code from "../assets/Code.svg"; // le </> entre Frontend et Design
import Canva from "../assets/Canva.svg"; // le crayon posé sous les cercles Figma / Canva

// ---------- Données (modifier ici pour ajouter / retirer un outil) ----------
// Pastilles : chaque outil a ses couleurs, sa taille de texte et son inclinaison.
// nouvelleLigne : la pastille passe sur la ligne du dessous (décalée vers la droite).
const WORKFLOW = [
  { nom: "Git", classes: "-rotate-3 bg-deep px-4 py-1.5 text-2xl text-light" },
  { nom: "GitHub", classes: "rotate-1 bg-medium px-4 py-1.5 text-2xl text-light" },
  { nom: "Responsive Design", classes: "rotate-3 bg-ink px-6 py-2 text-[1.7rem] text-light" },
  {
    nom: "Trello",
    classes: "border border-dashed border-ink bg-white px-4 py-1.5 text-2xl text-ink",
    nouvelleLigne: true,
  },
];
// Connaissances en cours d'exploration : une ligne = deux outils liés
const ADDITIONNEL = ["TypeScript / Next.js", "Node.js / Express", "MongoDB / Firebase"];

// Même grille pour les deux rangées : colonne de gauche souple, colonne de droite de 19 rem maximum
const GRILLE = "grid gap-14 min-[700px]:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]";

// Petit titre de groupe (FRONTEND, DESIGN…) avec un trait fin derrière qui se dessine
const TitreGroupe = ({ children }) => (
  <h3 className="flex items-center gap-3 text-eyebrow text-deep">
    {children}
    <motion.span
      aria-hidden="true"
      className="h-px w-30 origin-left bg-deep"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, ease: EASE }}
    />
  </h3>
);

// Trait ondulé sous "React" : il se dessine après l'apparition des lettres.
// Il est dessiné en SVG car text-decoration ne passe pas dans les lettres animées une à une.
const SouligneOndule = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 200 12"
    preserveAspectRatio="none"
    className="pointer-events-none absolute bottom-[-0.15em] left-0 h-[0.2em] w-full overflow-visible text-medium"
  >
    <motion.path
      d="M2 7 C 30 2, 60 11, 100 6 S 170 3, 198 7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay: 1.2 }}
    />
  </svg>
);

// Mot en contour (HTML5, CSS3) : même style partout
const CONTOUR = "font-bold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-deep)]";

const OutilsSection = () => {
  const { t } = useLang();
  const groupes = t.toolkit.groups;

  return (
    // id="outils" : cible du lien "Outils" de la Navbar. Fond lavande clair comme dans la maquette.
    <section id="outils" className="bg-lavender px-5 py-20 sm:px-10 lg:px-20">
      {/* ---------- En-tête de la section ---------- */}
      <HandNote className="text-deep">{t.toolkit.note}</HandNote>
      <AnimatedTitle
        before={t.toolkit.titleBefore}
        accent={t.toolkit.titleAccent}
        after={t.toolkit.titleAfter}
        className="mt-4 max-w-4xl font-serif text-display font-medium text-ink"
      />

      <div className="mt-14 flex flex-col gap-14">
        {/* ================= RANGÉE 1 : Frontend | Design ================= */}
        <div className={GRILLE}>
{/* ---------- FRONTEND ---------- */}
{/* containerType : la taille des mots suit la largeur de CETTE colonne (cqw),
    donc tout tient à toutes les largeurs, même à 320 px ou 760 px. */}
<div style={{ containerType: "inline-size" }}>
  <TitreGroupe>{groupes.frontend}</TitreGroupe>

  {/* Toutes les tailles ci-dessous sont en "em" : elles suivent la taille de JavaScript. */}
  <div className="mt-4 font-serif" style={{ fontSize: "clamp(2.5rem, 15cqw, 5.5rem)" }}>
    <p className="font-medium leading-none text-ink">
      <LettersReveal text="JavaScript" />
    </p>

    {/* Ligne 2 : React (souligné), HTML5 en contour, puis le </> dans la même ligne */}
    <div className="mt-3 flex flex-wrap items-baseline gap-x-[0.35em] gap-y-2">
      <span className="relative inline-block text-[0.75em] font-medium italic leading-none text-deep">
        <LettersReveal text="React" delay={0.5} />
        <SouligneOndule />
      </span>
      <Reveal as="span" delay={0.9} className={`text-[0.5em] ${CONTOUR}`}>
        HTML5
      </Reveal>
      <motion.img
        src={Code}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT}
        transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.8 }}
        className="pointer-events-none ml-[0.55em] h-auto w-[1.2em] shrink-0 self-center"
      />
    </div>

    {/* Ligne 3 : CSS3 en contour puis Tailwind CSS en plein */}
    <div className="mt-5 flex flex-wrap items-baseline gap-x-[0.22em] gap-y-2">
      <Reveal as="span" delay={1.0} className={`text-[0.5em] ${CONTOUR}`}>
        CSS3
      </Reveal>
      <Reveal as="span" delay={1.1} className="text-[0.5em] font-medium leading-none text-deep">
        Tailwind CSS
      </Reveal>
    </div>
  </div>
</div>

          {/* ---------- DESIGN : deux cercles qui se chevauchent + un crayon ---------- */}
          <div>
            <TitreGroupe>{groupes.design}</TitreGroupe>

            {/* Scène : tout est positionné en % de sa largeur, donc ça garde les mêmes proportions
                à toutes les tailles. Le texte des cercles suit aussi la largeur (cqw). */}
            <div
              className="relative mt-6 aspect-6/5 w-full max-w-75"
              style={{ containerType: "inline-size" }}
            >
              {/* Figma : grand cercle medium, derrière */}
              <Reveal variant="pop" delay={0.2} className="absolute left-[40%] top-0 z-0 w-[60%]">
                <motion.span
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex aspect-square w-full items-center justify-center rounded-full border border-ink bg-medium font-serif text-deep"
                  style={{ fontSize: "9.5cqw" }}
                >
                  Figma
                </motion.span>
              </Reveal>

              {/* Canva : cercle foncé, devant Figma */}
              <Reveal variant="pop" delay={0.45} className="absolute left-[20%] top-[37.6%] z-10 w-[40%]">
                <motion.span
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="flex aspect-square w-full items-center justify-center rounded-full border border-ink bg-deep font-serif text-medium"
                  style={{ fontSize: "9.5cqw" }}
                >
                  Canva
                </motion.span>
              </Reveal>

              {/* Crayon : en bas à gauche, sa pointe touche le cercle Canva */}
              <Reveal variant="pop" delay={0.7} className="pointer-events-none absolute left-0 top-[77%] z-20 w-[32%]">
                <img src={Canva} alt="" aria-hidden="true" className="h-auto w-full" />
              </Reveal>
            </div>
          </div>
        </div>

        {/* ================= RANGÉE 2 : Outils & workflow | Connaissances complémentaires ================= */}
        <div className={GRILLE}>
          {/* ---------- OUTILS & WORKFLOW : pastilles colorées, légèrement inclinées ---------- */}
          <div>
            <TitreGroupe>{groupes.workflow}</TitreGroupe>
            <motion.ul
              variants={liste(0.1, 0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-6"
            >
              {WORKFLOW.map(({ nom, classes, nouvelleLigne }) => {
                const pastille = (
                  <motion.span
                    variants={ITEM_POP}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.92 }}
                    className={`inline-block cursor-default font-serif ${classes}`}
                  >
                    {nom}
                  </motion.span>
                );
                // La pastille "nouvelleLigne" occupe toute la ligne du dessous et est décalée
                return nouvelleLigne ? (
                  <li key={nom} className="basis-full pl-[24%]">{pastille}</li>
                ) : (
                  <li key={nom}>{pastille}</li>
                );
              })}
            </motion.ul>
          </div>

          {/* ---------- CONNAISSANCES COMPLÉMENTAIRES : ce que j'explore ---------- */}
          <div>
            <TitreGroupe>{groupes.additional}</TitreGroupe>
            <HandNote className="mt-4 text-deep">{t.toolkit.additionalHint}</HandNote>
            <ul className="mt-2 flex flex-col gap-1 font-serif text-2xl italic text-ink">
              {ADDITIONNEL.map((ligne, i) => (
                <Reveal key={ligne} as="li" variant="gauche" delay={0.15 * i}>
                  {ligne}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutilsSection;