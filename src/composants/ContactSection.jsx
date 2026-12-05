// Section "Et si nous donnions vie à votre prochaine idée ?" : texte + bouton à gauche,
// liens Email / LinkedIn / GitHub à droite.
// Textes : fr.json / en.json, clé "contact".
//
// ANIMATIONS
// - Titre mot à mot, note qui s'écrit, paragraphe qui monte.
// - Le bouton principal est "magnétique" (attiré par le curseur), se soulève au survol, s'enfonce au clic.
// - Les liens arrivent en cascade ; au survol ils glissent vers la droite et leur icône pivote.
import { motion } from "motion/react";
import { LuMail } from "react-icons/lu";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { useLang } from "../i18n/LangContext";
import { ITEM_HAUT, VIEWPORT, liste } from "../animations/config";
import AnimatedTitle from "../animations/AnimatedTitle";
import HandNote from "../animations/HandNote";
import Magnetic from "../animations/Magnetic";
import Reveal from "../animations/Reveal";

// Coordonnées personnelles utilisées partout dans la section Contact.
// Elles restent centralisées ici pour faciliter une future modification.
const CONTACT = {
  email: "ramatoulaye9@gmail.com",
  linkedin: "https://www.linkedin.com/in/ramatoulaye-camara-832022355",
  github: "https://github.com/Ramatoulaye9",
};

// Une ligne de contact : icône + libellé.
// - href renseigné → vrai lien ; sinon → texte grisé avec le message "à ajouter"
// Au survol, la ligne glisse vers la droite et l'icône pivote en grossissant (classes group-hover).
const LienContact = ({ icone: Icone, label, href, placeholder }) => (
  <motion.li variants={ITEM_HAUT} whileHover={href ? { x: 10 } : undefined} className="group">
    {href ? (
      <a
        href={href}
        // Les liens externes (pas mailto) s'ouvrent dans un nouvel onglet
        {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
        className="flex items-center gap-4 font-serif text-2xl text-ink transition-colors hover:text-deep"
      >
        <Icone
          aria-hidden="true"
          className="h-7 w-7 text-deep transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
        />
        {label}
      </a>
    ) : (
      <span className="flex items-center gap-4 font-serif text-2xl text-ink/60">
        <Icone aria-hidden="true" className="h-7 w-7 text-medium" />
        {label}
        <span className="font-sans text-sm">{placeholder}</span>
      </span>
    )}
  </motion.li>
);

const ContactSection = () => {
  const { t } = useLang();
  const c = t.contact;

  return (
    // id="contact" : cible du bouton "Me contacter" (Navbar et Hero)
    <section id="contact" className="px-5 py-12 sm:px-10 md:py-20 lg:px-20">
      {/* Mobile : texte puis liens. À partir de md : côte à côte */}
      <div className="flex flex-col gap-14 md:flex-row md:items-center md:justify-between md:gap-20">
        {/* ---------- COLONNE GAUCHE : message et bouton ---------- */}
        <div className="md:w-3/5">
          <HandNote className="text-deep">{c.note}</HandNote>
          <AnimatedTitle
            before={c.titleBefore}
            accent={c.titleAccent}
            after={c.titleAfter}
            className="mt-4 font-serif text-display font-medium text-ink"
          />
          <Reveal delay={0.6}>
            <p className="mt-8 max-w-xl text-lead">{c.text}</p>
          </Reveal>

          {/* Le bouton ouvre le mail s'il est renseigné ; sinon il n'a pas de lien (pas de href) */}
          <Reveal delay={0.8} className="mt-10">
            <Magnetic>
              <motion.a
                href={CONTACT.email ? `mailto:${CONTACT.email}` : undefined}
                whileHover={{ y: -3 }}
                whileTap={{ y: 3, scale: 0.97 }}
                className="block bg-deep px-7 py-4 font-semibold text-light shadow-[6px_6px_0_var(--color-medium)] transition-shadow hover:shadow-[10px_10px_0_var(--color-medium)]"
              >
                {c.cta}
              </motion.a>
            </Magnetic>
          </Reveal>
        </div>

        {/* ---------- COLONNE DROITE : les liens (en cascade) ---------- */}
        <motion.ul
          variants={liste(0.15, 0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col gap-6"
        >
          <LienContact
            icone={LuMail}
            label={c.email}
            href={CONTACT.email && `mailto:${CONTACT.email}`}
            placeholder={c.emailToAdd}
          />
          <LienContact
            icone={FaLinkedin}
            label={c.linkedin}
            href={CONTACT.linkedin}
            placeholder={c.linkedinToAdd}
          />
          <LienContact
            icone={FaGithub}
            label={c.github}
            href={CONTACT.github}
            placeholder={c.githubToAdd}
          />
        </motion.ul>
      </div>
    </section>
  );
};

export default ContactSection;
