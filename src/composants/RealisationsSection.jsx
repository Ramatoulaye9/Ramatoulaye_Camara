// Section "Mes réalisations" : une carte par projet, alternant image à gauche / à droite,
// puis une carte pointillée "prochain projet".
// Les textes viennent de fr.json / en.json (clé "works") ; les données qui ne dépendent
// pas de la langue (liens, technologies, images) sont dans le tableau PROJETS plus bas.
//
// ANIMATIONS
// - Titre mot à mot, note manuscrite qui s'écrit.
// - Chaque projet : l'image se dévoile en rideau depuis son côté, le texte arrive de l'autre côté,
//   le numéro "pop", puis le contenu monte en cascade. Le texte dérive légèrement par rapport à l'image
//   au défilement (parallaxe). Au survol, l'image s'incline un peu.
// - Le projet foncé (02) se révèle par un balayage de couleur violette.
// - La carte "prochain projet" a une bordure pointillée qui défile en continu.
import { motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import { EASE } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Reveal from "../animations/Reveal";
import Parallax from "../animations/Parallax";
import Sakina from "../assets/sakinasFinds.png";
import Studio from "../assets/monStudioWeb.png";
import Portfolio from "../assets/Portfolio.png";
import Maquette from "../assets/ProjetMaquette.svg";
import Crayon from "../assets/ProjetCrayon.svg";



// Une carte de projet.
// - projet : les données fixes (numéro, url, technologies, image…)
// - reverse : true → l'image passe à droite (une carte sur deux)
const Projet = ({ projet, reverse }) => {
  const { t } = useLang();
  // Les textes de CE projet : t.works.projects[projet.key]
  const info = t.works.projects[projet.key];
  // Les étiquettes communes (Mon rôle, Technologies, Voir le site…)
  const labels = t.works.labels;

  // Les couleurs des petits titres (MON RÔLE…) changent selon le fond
  const couleurLabel = projet.dark ? "text-medium" : "text-deep";

  return (
    // relative + overflow-hidden : le balayage de couleur (fond foncé) reste dans la carte
    <article
      className={`relative overflow-hidden ${projet.dark ? "text-light" : ""}`}
    >
      {/* Fond violet des projets "dark" : il se déploie de gauche à droite quand la carte apparaît */}
      {projet.dark && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 origin-left bg-deep"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      )}

      {/* Mobile : image au-dessus du texte (flex-col). À partir de md : côte à côte (md:flex-row) */}
      <div
        className={`relative flex flex-col gap-6 px-5 py-10 sm:px-10 md:items-center md:gap-10 md:py-20 lg:px-20 ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        {/* En-tête mobile : numéro et titre ensemble, avant la capture. */}
        <div className="flex items-baseline gap-4 md:hidden">
          <span
            className={`font-serif text-index font-bold text-transparent ${
              projet.dark
                ? "[-webkit-text-stroke:2px_var(--color-light)]"
                : "[-webkit-text-stroke:2px_var(--color-deep)]"
            }`}
          >
            {projet.number}
          </span>
          <h3 className="font-serif text-heading">{info.name}</h3>
        </div>

        {/* ---------- Image du projet ---------- */}
        <Reveal variant="rideau" amount={0.15} className="md:w-1/2">
          <motion.div
            initial={{ rotate: reverse ? 2 : -2 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="border-2 border-deep bg-light p-1 shadow-[8px_8px_0_var(--color-medium)]"
          >
            {projet.image ? (
              <img src={projet.image} alt={info.name} className="w-full" />
            ) : (
              <div
                className={`flex aspect-16/10 w-full items-center justify-center border-2 border-dashed p-6 text-center font-hand text-note ${
                  projet.dark ? "border-medium text-medium" : "border-deep text-deep"
                }`}
              >
                {labels.screenshotToAdd}
              </div>
            )}
          </motion.div>

          {projet.url && (
            <motion.a
              href={projet.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 4 }}
              className="mx-auto mt-5 block w-fit -rotate-2 font-hand text-note text-deep"
            >
              {projet.label}
            </motion.a>
          )}
        </Reveal>

        {/* ---------- Texte du projet ---------- */}
        {/* Parallax : le texte dérive un peu par rapport à l'image quand on défile */}
        <Parallax distance={18} className="md:w-1/2">
          {/* Numéro en contour seulement : le trait prend la couleur selon le fond.
              "pop" depuis la gauche (origin-left) : il grossit avec un petit rebond. */}
          <Reveal variant="pop" className="origin-left hidden md:block">
            <span
              className={`block font-serif text-index font-bold text-transparent ${
                projet.dark
                  ? "[-webkit-text-stroke:2px_var(--color-light)]"
                  : "[-webkit-text-stroke:2px_var(--color-deep)]"
              }`}
            >
              {projet.number}
            </span>
          </Reveal>

          {/* Les blocs de texte montent l'un après l'autre (delay croissant) */}
          <Reveal delay={0.1} className="hidden md:block">
            <h3 className="mt-2 font-serif text-heading">{info.name}</h3>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-lg text-lead">{info.description}</p>
          </Reveal>

          {/* Rôle et technologies : liste de définitions (terme + valeur) */}
          <Reveal delay={0.3}>
            <dl className="mt-6 grid grid-cols-1 gap-3 md:mt-8 md:flex md:flex-col md:gap-4">
              <div>
                <dt className={`text-eyebrow ${couleurLabel}`}>{labels.role}</dt>
                <dd className="mt-1">{info.role}</dd>
              </div>
              <div>
                <dt className={`text-eyebrow ${couleurLabel}`}>{labels.tech}</dt>
                {/* Les technologies sont communes aux deux langues : elles viennent de PROJETS */}
                <dd className="mt-1">{projet.tech}</dd>
              </div>
            </dl>
          </Reveal>

          {/* Liens : "Voir le site" et GitHub ne s'affichent que si le lien existe.
              Au survol, le lien glisse un peu vers la droite. */}
          <Reveal delay={0.4} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            {projet.url && (
              <motion.a
                href={projet.url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.96 }}
                className="border-b-2 border-current pb-1 font-semibold"
              >
                {labels.viewSite}
                <span className="ml-2 font-normal opacity-80">{projet.label}</span>
              </motion.a>
            )}
            {projet.github && (
              <motion.a
                href={projet.github}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.96 }}
                className="border-b-2 border-current pb-1 font-semibold"
              >
                {labels.github}
              </motion.a>
            )}
            {projet.figma && (
              <motion.a
                href={projet.figma}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.96 }}
                className="border-b-2 border-current pb-1 font-semibold"
              >
                {labels.viewFigma}
              </motion.a>
            )}
          </Reveal>
        </Parallax>
      </div>
    </article>
  );
};

// Données des projets qui ne changent pas avec la langue.
// key → correspond à t.works.projects.<key> dans les JSON
// url / github : laisser vide ("") tant que le lien n'existe pas → le lien est alors masqué
// image : importer la capture d'écran (ex. import sakinasImg from "../assets/sakinas.png") puis la mettre ici
const PROJETS = [
  {
    key: "sakinasFinds",
    number: "01",
    url: "https://sakinasfinds.com",
    label: "sakinasfinds.com",
    github: "",
    figma: "",
    tech: "React, Firebase, Cloudinary, Vercel",
    image: Sakina,
    dark: false,
  },
  {
    key: "portfolio",
    number: "02",
    url: "",
    label: "",
    github: "https://github.com/Ramatoulaye9/Ramatoulaye_Camara.git",
    figma: "https://www.figma.com/proto/83IDtG6VaImHhxifuPp0OA/Sans-titre?node-id=1-5&t=tM7d4E1r018Mkh92-1&scaling=scale-down&content-scaling=fixed&page-id=1%3A4&starting-point-node-id=1%3A5",
    tech: "React, Vite, Tailwind CSS, Framer Motion",
    image: Portfolio,
    dark: true,
  },
  {
    key: "monStudioWeb",
    number: "03",
    url: "https://mon-studio-web.vercel.app",
    label: "mon-studio-web.vercel.app",
    github: "",
    figma: "",
    tech: "Claude AI, React, Firebase, Vercel",
    image: Studio,
    dark: false,
  },
];

const RealisationsSection = () => {
  const { t } = useLang();

  return (
    // id="projets" : cible du lien de la Navbar et du bouton "Découvrir mes projets"
    <section id="projets" className="font-serif">
      {/* ---------- En-tête de la section ---------- */}
      <div className="flex flex-col px-5 pt-20 sm:px-10 lg:px-20">
        {/* Mobile : titre au-dessus du paragraphe. À partir de md : côte à côte */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:gap-10">
          <div className="md:text-nowrap">
            <HandNote className="text-deep">{t.works.note}</HandNote>
            <AnimatedTitle
              before={t.works.titleBefore}
              accent={t.works.titleAccent}
              after={t.works.titleAfter}
              className="mt-4 font-serif text-display font-medium text-ink"
            />
          </div>
          <Reveal delay={0.3}>
            <p className="font-sans text-lead">{t.works.description}</p>
          </Reveal>
        </div>
        <Reveal delay={0.4}>
          <p className="mt-6 font-sans text-deep">{t.works.subtitle}</p>
        </Reveal>
      </div>

      {/* ---------- Les projets : un map sur le tableau PROJETS ---------- */}
      <div className="mt-10">
        {PROJETS.map((p, i) => (
          <Projet key={p.key} projet={p} reverse={i % 2 === 1} />
        ))}
      </div>

     {/* ---------- Carte 04 : prochain projet ---------- */}
<div className="px-5 pb-12 sm:px-10 md:pb-20 lg:px-20">
  <Reveal
    variant="zoom"
    className="relative flex flex-col items-center justify-between gap-8 px-4 py-8 text-center text-deep sm:flex-row sm:gap-8 sm:px-6 sm:py-10"
  >
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border-2 border-dashed border-deep bordure-marche"
    />

    {/* Numéro + titre : le titre peut passer sur deux lignes, il ne déborde plus sur les images */}
    <div className="flex min-w-0 items-center gap-3 sm:flex-1 sm:justify-start sm:text-left">
      <span className="shrink-0 font-serif text-index font-bold text-transparent [-webkit-text-stroke:2px_var(--color-deep)]">
        04
      </span>
      <p className="min-w-0 font-serif text-note text-deep">
        {t.works.projects.next.title}
      </p>
    </div>

    {/* Illustrations : jamais écrasées (shrink-0) */}
    <div className="flex shrink-0 items-end justify-center gap-3 sm:gap-4">
      <img src={Maquette} alt="Maquette" className="h-auto w-24 max-h-24 md:w-28 md:max-h-28 lg:w-36 lg:max-h-36" />
      <img src={Crayon} alt="Crayon" className="h-auto w-14 max-h-20 md:w-16 md:max-h-24 lg:w-24 lg:max-h-28" />
    </div>
  </Reveal>
</div>
    </section>
  );
};

export default RealisationsSection;
