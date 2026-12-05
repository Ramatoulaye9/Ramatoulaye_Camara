// Section "Ce que j'aime réaliser" : trois domaines (UI Design, Figma to React, Website Design & Development).
// Les textes viennent de fr.json / en.json (clé "what", tableau "items") ;
// le numéro et l'image de chaque domaine sont dans le tableau DOMAINES plus bas.
//
// ANIMATIONS
// - Titre mot à mot, note manuscrite qui s'écrit.
// - Chaque domaine : l'image entre par son côté avec un fondu, le texte arrive de l'autre côté,
//   le numéro "pop". Au survol, l'illustration fait un petit "wiggle" (balancement).
import { motion } from "motion/react";
import { useLang } from "../i18n/LangContext";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Reveal from "../animations/Reveal";
import UIdesign from "../assets/UIdesign.png";
import figmaToReact from "../assets/maquetteCode.png";
import websiteDeDev from "../assets/websiteDeDev.png";

// Un domaine : image d'un côté, numéro + titre + texte de l'autre.
// - item : données fixes (numéro, image)
// - index : position du domaine → sert à retrouver son texte dans t.what.items[index]
// - reverse : true → l'image passe à droite (un domaine sur deux)
const Domaine = ({ item, index, reverse }) => {
  const { t } = useLang();
  // Le titre et le texte de CE domaine, dans la langue courante
  const info = t.what.items[index];

  return (
    <article>
      <div
        className={`flex flex-col gap-5 py-8 md:items-center md:gap-8 lg:gap-20 ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        }`}
      >
        <div className="flex items-baseline gap-3 md:hidden">
          <span className="font-serif text-index font-bold text-transparent [-webkit-text-stroke:2px_var(--color-deep)]">
            {item.number}
          </span>
          <h3 className="font-serif text-heading">{info.title}</h3>
        </div>

        <Reveal
          variant={reverse ? "droite" : "gauche"}
          amount={0.15}
          className="mx-auto w-4/5 md:w-1/2"
        >
          <motion.img
            src={item.image}
            alt={info.title}
            className="w-full"
            whileHover={{ rotate: [0, -2.5, 2.5, -1, 0], scale: 1.04 }}
            transition={{ duration: 0.6 }}
          />
        </Reveal>

        <Reveal
          variant={reverse ? "gauche" : "droite"}
          delay={0.15}
          amount={0.15}
          className="md:w-1/2"
        >
          <div className="hidden md:block">
            <span className="font-serif text-index font-bold text-transparent [-webkit-text-stroke:2px_var(--color-deep)]">
              {item.number}
            </span>
            <h3 className="mt-2 font-serif text-heading">{info.title}</h3>
          </div>
          <p className="mt-2 text-base leading-relaxed md:mt-4 md:text-lead">{info.text}</p>
        </Reveal>
      </div>
    </article>
  );
};

// Données des domaines qui ne changent pas avec la langue (ordre = ordre dans t.what.items)
const DOMAINES = [
  { number: "01", image: UIdesign },
  { number: "02", image: figmaToReact },
  { number: "03", image: websiteDeDev },
];

const DomainesSection = () => {
  const { t } = useLang();

  return (
    // id="realise" : cible du lien "Ce que je réalise" de la Navbar. bg-lavender : fond de la section.
    // overflow-hidden : les éléments qui arrivent de la droite (décalés au départ) ne doivent
    // pas élargir la page et créer une barre de défilement horizontale.
    <section
      id="realise"
      className="overflow-hidden bg-lavender px-5 py-12 font-serif sm:px-10 md:py-20 lg:px-20"
    >
      {/* ---------- En-tête de la section ---------- */}
      <div className="flex flex-col">
        <HandNote className="text-deep">{t.what.note}</HandNote>
        <AnimatedTitle
          before={t.what.titleBefore}
          accent={t.what.titleAccent}
          after={t.what.titleAfter}
          className="mt-4 font-serif text-display font-medium text-ink"
        />
      </div>

      {/* ---------- Les trois domaines : un map sur le tableau DOMAINES ---------- */}
      <div className="mt-6 md:mt-10">
        {DOMAINES.map((d, i) => (
          <Domaine key={d.number} item={d} index={i} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

export default DomainesSection;
