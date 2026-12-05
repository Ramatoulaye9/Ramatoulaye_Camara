// Pied de page : copyright à gauche, signature manuscrite à droite (empilés sur mobile).
// Textes : fr.json / en.json, clé "footer".
// Animation : le copyright monte en fondu et la signature "s'écrit" à la main.
// margin="0px" : le footer est tout en bas de la page, il ne peut pas remonter plus haut que
// le bas de l'écran. Avec la marge habituelle (8 % ignorés en bas), ses textes ne se
// déclenchaient jamais et restaient invisibles.
import { useLang } from "../i18n/LangContext";
import HandNote from "../animations/HandNote";
import Reveal from "../animations/Reveal";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="border-t border-lavender px-5 py-8 sm:px-10 lg:px-20">
      <div className="flex flex-col items-center gap-2 text-center text-sm sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <Reveal margin="0px">
          <p>{t.footer.rights}</p>
        </Reveal>
        <HandNote delay={0.2} margin="0px" className="text-deep">
          {t.footer.signature}
        </HandNote>
      </div>
    </footer>
  );
};

export default Footer;
