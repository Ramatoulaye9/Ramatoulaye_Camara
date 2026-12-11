// Section "Mon parcours", en trois blocs :
//   1. Expérience (01)  : carte foncée (poste actuel) à gauche, frise des expériences précédentes à droite
//      (en premier : c'est ce que les recruteurs cherchent d'abord)
//   2. Formation (02)   : carte à gauche, collage de photos "polaroïd" à droite
//   3. Formation complémentaire (03) : bandeau pleine largeur, juste sous la formation
// Textes : fr.json / en.json, clé "path" (education, experience, complement).
//
// ANIMATIONS
// - Les cartes glissent depuis les côtés, leur contenu arrive en cascade.
// - Les 3 polaroïds TOMBENT sur la table (chute + rotation qui se stabilise, avec rebond), l'un après l'autre.
// - Au survol : le polaroïd se redresse et grossit. Sur grand écran, on peut aussi le DÉPLACER à la souris.
// - Le grand cercle derrière les photos se dilate.
// - La frise des expériences : le trait se DESSINE de haut en bas, les étapes apparaissent l'une après l'autre.
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { LuImage, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { PiSparkleFill } from "react-icons/pi";
import { useLang } from "../i18n/LangContext";
import { EASE, ITEM_HAUT, SPRING_DOUX, VIEWPORT, liste } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Reveal from "../animations/Reveal";
import useIsDesktop from "../animations/useIsDesktop";
import Remise from "../assets/remiseDiplome.jpeg"
import Saramati from "../assets/Saramati.png"
import SemaineIntensive from "../assets/SemaineIntensive.png"
import portfolioStage from "../assets/portfolioStage.png"
import ProjetFox from "../assets/ProjetFox.png"
import ProjetColorpicker from "../assets/ProjetColorpicker.png"

// Les 3 photos du collage. Elles ne dépendent pas de la langue ; seule la légende change
// (t.path.education.photos[i]).
// image : importer la photo (ex. import semaine from "../assets/semaine.jpg") puis la mettre ici.
// position : classes Tailwind qui placent chaque polaroïd dans le collage.
// angle : inclinaison (en degrés) une fois posé sur la table.
// Les 3 cadres sont décalés pour ne jamais se cacher les légendes (un en haut à gauche,
// un au milieu à droite, un en bas à gauche).
const PHOTOS = [
  { image: SemaineIntensive, position: "left-0 top-0", angle: 4.33 },
  { image: Remise, position: "left-[51%] top-[26.7%]", angle: -5.48 },
  { image: Saramati, position: "bottom-0 left-0", angle: 3.18 },
];

// Le conteneur du collage ne fait que transmettre hidden/visible à ses enfants
const COLLAGE = { hidden: {}, visible: {} };

// Le grand cercle derrière les photos se dilate depuis son centre
const CERCLE = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { ...SPRING_DOUX, delay: 0.2 } },
};

// Un polaroïd : cadre blanc, photo (ou placeholder) et légende manuscrite en dessous.
// - index : sert à échelonner la chute (le 2e tombe après le 1er…)
// - zone : le conteneur du collage, pour que le déplacement à la souris reste dans ses limites
// - deplacable : vrai seulement sur grand écran (sur mobile, glisser le doigt doit faire défiler la page)
const Polaroid = ({ photo, legende, index, zone, deplacable }) => (
  <motion.figure
    // absolute : placé dans le collage ; w-56 : largeur proche de la maquette
    className={`absolute z-10 w-[46%] border-2 border-ink bg-white p-3 pb-2 shadow-[8px_8px_0_var(--color-medium)] ${photo.position} ${
      deplacable ? "cursor-grab" : ""
    }`}
    style={{ containerType: "inline-size" }}
    variants={{
      // Départ : très haut, très penché, invisible. Arrivée : en place, à son angle.
      hidden: { opacity: 0, y: -280, rotate: photo.angle - 25 },
      visible: {
        opacity: 1,
        y: 0,
        rotate: photo.angle,
        transition: {
          type: "spring",
          stiffness: 90,
          damping: 11,
          delay: 0.45 + index * 0.22,
        },
      },
    }}
    // Au survol : il se redresse, grossit et passe devant les autres.
    // (On n'anime pas "y" ici pour ne pas annuler un déplacement fait à la souris.)
    whileHover={{ rotate: 0, scale: 1.07, zIndex: 20 }}
    whileTap={{ scale: 1.03 }}
    // Déplacement à la souris : limité à la zone du collage, sans élan, un peu élastique au bord
    drag={deplacable}
    dragConstraints={zone}
    dragElastic={0.2}
    dragMomentum={false}
    whileDrag={{ scale: 1.1, rotate: 0, zIndex: 30, cursor: "grabbing" }}
  >
    {/* Morceau de scotch lavande, différent d'un cadre à l'autre. */}
    <span
      aria-hidden="true"
      className={`absolute -top-5 left-1/2 z-20 h-8 w-24 -translate-x-1/2 bg-medium/45 ${
        index % 2 === 0 ? "-rotate-6" : "rotate-6"
      } ${index === 1 ? "-translate-x-2/3" : ""}`}
    />

    {/* Zone photo : aucun fond coloré ne dépasse du cadre pointillé. */}
    <div className="relative flex aspect-4/5 items-center justify-center bg-white">
      <div className="absolute inset-3 z-10 border-2 border-dashed border-medium pointer-events-none" />
      {photo.image ? (
        <div className="absolute inset-3 z-0 overflow-hidden">
          <img
            src={photo.image}
            alt={legende}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <LuImage aria-hidden="true" className="h-8 w-8 text-medium" />
      )}
    </div>
    <figcaption
      className="mt-2 whitespace-nowrap text-center font-hand text-deep"
      style={{ fontSize: "clamp(0.8rem, 10.5cqw, 1.35rem)" }}
    >
      {legende}
    </figcaption>
  </motion.figure>
);

//Éléments des expériences précédentes
  const EXPERIENCE_ASSETS= {
    portfolioStage:{
      image: portfolioStage,
      url: "https://portfolio-frontend-ec7j.onrender.com"
    },
    ProjetFox:{
      image: ProjetFox,
      url: ""
    },
    ProjetColorPicker:{
      image: ProjetColorpicker,
      url: ""
    }
  }
  

// Le trait vertical de la frise se dessine de haut en bas (il grandit depuis son sommet)
const TRAIT = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.4, ease: EASE } },
};

// Le gros numéro en contour (01, 02, 03), comme dans les autres sections.
// contour : classe Tailwind qui donne la couleur du trait (violet foncé sur fond clair, moyen sur fond foncé)
const Numero = ({ children, contour }) => (
  <span className={`font-serif text-index font-bold text-transparent ${contour}`}>{children}</span>
);

// ---------- Bloc 1a : la carte de l'expérience actuelle (fond foncé) ----------
const CarteExperience = ({ exp }) => (
  <article className="border-2 border-ink bg-deep p-6 text-light shadow-[8px_8px_0_var(--color-medium)] sm:p-8">
    <p className="text-eyebrow text-medium">{exp.label}</p>

    <div className="mt-4 flex items-start gap-5">
      <Numero contour="[-webkit-text-stroke:2px_var(--color-medium)]">01</Numero>
      <div>
        {/* Le poste : avant + mot mis en valeur (italique violet clair) + après */}
        <h3 className="font-serif text-heading">
          {exp.roleBefore}
          <em className="text-medium">{exp.roleAccent}</em>
          {exp.roleAfter}
        </h3>
        <p className="mt-1 font-serif text-lg italic text-lavender">{exp.company}</p>
      </div>
    </div>

    <p className="mt-4 text-eyebrow text-medium">{exp.dates}</p>

    {/* Les missions arrivent l'une après l'autre */}
    <motion.ul
      variants={liste(0.15, 0.3)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="mt-6 flex flex-col gap-3 border-t border-medium/40 pt-6"
    >
      {exp.missions.map((mission) => (
        <motion.li key={mission} variants={ITEM_HAUT} className="flex gap-3">
          <PiSparkleFill aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 text-medium" />
          <p>{mission}</p>
        </motion.li>
      ))}
    </motion.ul>
  </article>
);

// ---------- Bloc 1b : la frise des expériences précédentes ----------
// Un trait vertical relie des pastilles (une par expérience). Le trait se dessine pendant que
// les étapes apparaissent en cascade.
const FriseExperiences = ({ label, etapes }) => {
  const [ouverte, setOuverte] = useState(null);

  return (
  <div className="hidden lg:block">
    <p className="text-eyebrow text-deep">{label}</p>

    <motion.div
      variants={liste(0.22, 0.15)}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...VIEWPORT, amount: 0.15 }}
      className="relative mt-6"
    >
      {/* Le trait : left-1.25 (5 px) = au centre des pastilles (12 px de wide). originY: 0 : il pousse vers le bas */}
      <motion.span
        aria-hidden="true"
        variants={TRAIT}
        style={{ originY: 0 }}
        className="absolute bottom-2 left-1.25 top-2 w-0.5 bg-medium"
      />
      <ol className="flex flex-col gap-8">
        {etapes.map((etape, i) => {
          const aDesDetails = (etape.points?.length || 0) > 1;

          return (
          <motion.li
            key={`${etape.period}-${etape.title}`}
            variants={ITEM_HAUT}
            className="relative pl-9"
          >
            {/* La pastille posée sur le trait */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-deep bg-light"
            />
            <button
              type="button"
              aria-expanded={aDesDetails ? ouverte === i : undefined}
              onClick={aDesDetails ? () => setOuverte((courante) => (courante === i ? null : i)) : undefined}
              className={aDesDetails ? "group w-full text-left" : "w-full text-left"}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-eyebrow text-deep">{etape.period}</p>
                  <h4 className="mt-1 font-serif text-xl font-medium">{etape.title}</h4>
                  {etape.company && <p className="font-serif italic text-deep">{etape.company}</p>}
                </div>
                {aDesDetails && (
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-deep font-serif text-lg leading-none text-deep transition-colors group-hover:bg-deep group-hover:text-light"
                  >
                    {ouverte === i ? "−" : "+"}
                  </span>
                )}
              </div>

              {(etape.text || etape.points?.[0]) && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/80">
                  {etape.text || etape.points[0]}
                </p>
              )}
            </button>

            {ouverte === i && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="overflow-hidden"
              >
                {(etape.points || []).slice(1).map((point) => (
                  <p key={point} className="mt-3 border-l border-medium pl-3 text-base leading-relaxed">{point}</p>
                ))}

                {etape.projectKey && (
                  <ExperienceProjects
                    projectKey={etape.projectKey}
                    projectLinkLabel={etape.projectLinkLabel}
                  />
                )}
              </motion.div>
            )}
          </motion.li>
          );
        })}
      </ol>
    </motion.div>
  </div>
  );
};

// ---------- Bloc 1c : slider mobile des expériences précédentes ----------
// Sur téléphone, une seule expérience est affichée à la fois. Les flèches remplacent
// une longue frise verticale : toutes les expériences restent accessibles, mais le parcours
// prend nettement moins de place.
const SliderExperiences = ({ label, etapes }) => {
  const [index, setIndex] = useState(0);
  const etape = etapes[index];
  const precedent = () => setIndex((i) => (i === 0 ? etapes.length - 1 : i - 1));
  const suivant = () => setIndex((i) => (i === etapes.length - 1 ? 0 : i + 1));

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between">
        <p className="text-eyebrow text-deep">{label}</p>
        <p className="font-serif text-sm text-deep">{String(index + 1).padStart(2, "0")} / {String(etapes.length).padStart(2, "0")}</p>
      </div>

      <motion.article
        key={`${etape.period}-${etape.title}`}
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="mt-5 min-h-44 border-l-2 border-medium pl-5"
      >
        <p className="text-eyebrow text-deep">{etape.period}</p>
        <h4 className="mt-2 font-serif text-xl font-medium">{etape.title}</h4>
        {etape.company && <p className="font-serif italic text-deep">{etape.company}</p>}
        {etape.text && (
          <p className="mt-3 border-l border-medium pl-3 text-base leading-relaxed">{etape.text}</p>
        )}
        {(etape.points || []).slice(1).map((point) => (
          <p key={point} className="mt-3 border-l border-medium pl-3 text-base leading-relaxed">{point}</p>
        ))}

        {etape.projectKey && (
          <ExperienceProjects
            projectKey={etape.projectKey}
            projectLinkLabel={etape.projectLinkLabel}
          />
        )}
      </motion.article>

      <div className="mt-5 flex items-center justify-between">
        <button type="button" onClick={precedent} aria-label="Expérience précédente" className="flex h-11 w-11 items-center justify-center border-2 border-deep text-deep">
          <LuChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <div className="flex gap-2" aria-hidden="true">
          {etapes.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-deep" : "w-1.5 bg-medium"}`} />
          ))}
        </div>
        <button type="button" onClick={suivant} aria-label="Expérience suivante" className="flex h-11 w-11 items-center justify-center bg-deep text-light">
          <LuChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

// ---------- Bloc 3 : la formation complémentaire (bandeau lavande pleine largeur) ----------
const CarteComplement = ({ comp }) => (
  <article className="border-2 border-ink bg-lavender p-6 shadow-[8px_8px_0_var(--color-medium)] sm:p-8 lg:flex lg:items-center lg:gap-12">
    <div className="flex items-start gap-5 lg:w-1/2">
      <Numero contour="[-webkit-text-stroke:2px_var(--color-deep)]">03</Numero>
      <div>
        <p className="text-eyebrow text-deep">{comp.label}</p>
        <h3 className="mt-1 font-serif text-heading">{comp.title}</h3>
      </div>
    </div>
    <div className="mt-5 lg:mt-0 lg:w-1/2">
      <p>{comp.text}</p>
      <p className="mt-3 text-eyebrow text-deep">
        {comp.school} · {comp.dates}
      </p>
    </div>
  </article>
);

// Composant commun pour rendre une ou plusieurs captures en rangée, desktop comme mobile
const ExperienceProjects = ({ projectKey, projectLinkLabel }) => {
  if (!projectKey) return null;

  const keys = Array.isArray(projectKey) ? projectKey : [projectKey];
  const projets = keys.map((key) => ({ key, ...EXPERIENCE_ASSETS[key] })).filter((projet) => projet.image);

  if (projets.length === 0) return null;

  return (
    <div className={`mt-4 grid gap-3 sm:gap-5 ${projets.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
      {projets.map((projet) => (
        <div key={projet.key} className="min-w-0">
          {projet.url ? (
            <a href={projet.url} target="_blank" rel="noreferrer" className="block">
              <img
                src={projet.image}
                alt={projectLinkLabel || projet.key}
                className="w-full border-2 border-deep bg-light p-1 shadow-[6px_6px_0_var(--color-medium)]"
              />
            </a>
          ) : (
            <img
              src={projet.image}
              alt={projectLinkLabel || projet.key}
              className="w-full border-2 border-deep bg-light p-1 shadow-[6px_6px_0_var(--color-medium)]"
            />
          )}

          {projet.url && (
            <a
              href={projet.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block border-b-2 border-deep text-sm font-semibold sm:text-base"
            >
              {projectLinkLabel}
            </a>
          )}
        </div>
      ))}
    </div>
  );
};

const ParcoursSection = () => {
  const { t } = useLang();
  // Raccourcis : expérience, formation, formation complémentaire
  const exp = t.path.experience;
  const edu = t.path.education;
  const comp = t.path.complement;
  // Le collage (pour limiter le déplacement des polaroïds) et la détection du grand écran
  const zone = useRef(null);
  const desktop = useIsDesktop();

  return (
    // id="parcours" : cible du lien "Mon parcours" de la Navbar. overflow-hidden : le cercle décoratif ne déborde pas.
    <section id="parcours" className="overflow-hidden px-5 py-12 sm:px-10 md:py-20 lg:px-20">
      {/* ---------- En-tête de la section ---------- */}
      <HandNote className="text-deep">{t.path.note}</HandNote>
      <AnimatedTitle
        before={t.path.titleBefore}
        accent={t.path.titleAccent}
        after={t.path.titleAfter}
        className="mt-4 font-serif text-display font-medium text-ink"
      />

      {/* ---------- EXPÉRIENCE (01) : carte foncée à gauche, frise des expériences précédentes à droite ---------- */}
      {/* items-start : chaque colonne garde sa hauteur (la carte ne s'étire pas pour égaler la frise) */}
      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:items-start lg:gap-20">
        <Reveal variant="gauche" amount={0.1}>
          <CarteExperience exp={exp} />
        </Reveal>
        <Reveal variant="droite" amount={0.1} delay={0.15}>
          <FriseExperiences label={exp.earlierLabel} etapes={exp.earlier} />
          <SliderExperiences label={exp.earlierLabel} etapes={exp.earlier} />
        </Reveal>
      </div>

      {/* ---------- FORMATION (02) : carte à gauche, collage de photos à droite ---------- */}
      {/* Mobile : carte au-dessus des photos. À partir de lg : côte à côte */}
      <div className="mt-24 flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-20">
        {/* ---------- COLONNE GAUCHE : la carte "Formation" (glisse depuis la gauche) ---------- */}
        <Reveal variant="gauche" amount={0.15} className="lg:w-1/2">
          <article className="border-2 border-ink bg-light p-6 shadow-[8px_8px_0_var(--color-medium)] sm:p-8">
            <p className="text-eyebrow text-deep">{edu.label}</p>

            <div className="mt-4 flex items-start gap-5">
              {/* Numéro en contour, comme dans les autres sections */}
              <Numero contour="[-webkit-text-stroke:2px_var(--color-deep)]">02</Numero>
              <div>
                <h3 className="font-serif text-heading">{edu.school}</h3>
                <p className="mt-1 font-serif text-lg italic text-deep">{edu.degree}</p>
              </div>
            </div>

            {/* Le programme : une ligne par groupe d'années (1·2 puis 3), qui arrivent l'une après l'autre */}
            <p className="mt-6 text-eyebrow text-deep">{edu.programLabel}</p>
            <motion.ul
              variants={liste(0.18, 0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-3 flex flex-col gap-3"
            >
              {edu.years.map((annee) => (
                <motion.li key={annee.label} variants={ITEM_HAUT} className="flex gap-3">
                  <PiSparkleFill aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 text-medium" />
                  <p>
                    <strong className="font-semibold">{annee.title}.</strong> {annee.text}
                  </p>
                </motion.li>
              ))}
            </motion.ul>

            {/* Lieu et dates, en deux colonnes */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-lavender pt-6">
              <div>
                <dt className="text-eyebrow text-deep">{edu.placeLabel}</dt>
                <dd className="mt-1">{edu.city}</dd>
              </div>
              <div>
                <dt className="text-eyebrow text-deep">{edu.datesLabel}</dt>
                <dd className="mt-1">{edu.dates}</dd>
              </div>
            </dl>
          </article>
        </Reveal>

        {/* ---------- COLONNE DROITE : le collage de polaroïds ---------- */}
        {/* relative + hauteur fixe : les polaroïds "absolute" se placent à l'intérieur de ce bloc.
            Il déclenche la chute des polaroïds quand il entre dans l'écran. */}
        <motion.div
          ref={zone}
          variants={COLLAGE}
          initial="hidden"
          whileInView="visible"
          viewport={{ ...VIEWPORT, amount: 0.2 }}
          className="relative hidden aspect-460/660 w-full max-w-115 lg:ml-auto lg:block lg:w-1/2"
        >
          <motion.div
            aria-hidden="true"
            variants={CERCLE}
            className="absolute left-[13%] top-[4%] z-0 aspect-square w-[112%] rounded-full bg-lavender"
          />
          <motion.div
            aria-hidden="true"
            variants={CERCLE}
            className="absolute left-[15.5%] top-[7%] z-0 aspect-square w-[112%] rounded-full border-2 border-ink"
          />
          {PHOTOS.map((photo, i) => (
            <Polaroid
              key={i}
              index={i}
              photo={photo}
              legende={edu.photos[i]}
              zone={zone}
              deplacable={desktop}
            />
          ))}
        </motion.div>
      </div>

      {/* Collage responsive : visible sur mobile/tablette, sous la carte Formation. */}
      <motion.div
        variants={COLLAGE}
        initial="hidden"
        whileInView="visible"
        viewport={{ ...VIEWPORT, amount: 0.15 }}
        className="relative mx-auto mt-10 h-112 w-full max-w-md lg:hidden"
      >
        <motion.div aria-hidden="true" variants={CERCLE} className="absolute inset-x-0 bottom-4 mx-auto aspect-square w-[85%] rounded-full bg-lavender" />
        <motion.div aria-hidden="true" variants={CERCLE} className="absolute inset-x-0 bottom-0 mx-auto aspect-square w-[85%] rounded-full border-2 border-ink" />
        {PHOTOS.map((photo, i) => (
          <motion.figure
            key={i}
            variants={{
              hidden: { opacity: 0, y: -40, rotate: photo.angle - 12 },
              visible: { opacity: 1, y: 0, rotate: photo.angle, transition: { ...SPRING_DOUX, delay: i * 0.12 } },
            }}
            className={`absolute w-40 border-2 border-ink bg-white p-2 shadow-[6px_6px_0_var(--color-medium)] ${i === 0 ? "left-0 top-4" : i === 1 ? "right-0 top-28" : "bottom-0 left-12"}`}
          >
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-3 bg-medium/45" />
            <div className="relative flex aspect-4/5 items-center justify-center bg-white">
              <div className="absolute inset-2 z-10 border-2 border-dashed border-medium" />
              {photo.image ? (
                <img src={photo.image} alt={edu.photos[i]} draggable={false} className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] object-cover" />
              ) : (
                <LuImage aria-hidden="true" className="h-7 w-7 text-medium" />
              )}
            </div>
            <figcaption className="mt-1 whitespace-nowrap text-center font-hand text-base text-deep">{edu.photos[i]}</figcaption>
          </motion.figure>
        ))}
      </motion.div>

      {/* ---------- FORMATION COMPLÉMENTAIRE (03) : juste sous la formation ---------- */}
      <Reveal variant="zoom" amount={0.2} className="mt-12 md:mt-20">
        <CarteComplement comp={comp} />
      </Reveal>
    </section>
  );
};

export default ParcoursSection;
