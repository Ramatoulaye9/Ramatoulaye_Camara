// =====================================================================
// LangContext : la langue du site, gérée à UN SEUL endroit.
//
// Avant, chaque section avait son propre useState("fr") et son propre bouton :
// cliquer sur EN ne changeait donc qu'une seule section. Maintenant, tout le
// site lit la même langue via le hook useLang().
//
// STRUCTURE DES FICHIERS DE TEXTE (fr.json et en.json, à la racine) :
//   meta      → titre et description de la page
//   nav       → liens de la barre de navigation
//   hero      → section d'accueil (greeting, titleBefore/Accent/After, notes…)
//   works     → "Mes réalisations" (labels, projects.<clé>)
//   what      → "Ce que j'aime réaliser" (items[])
//   about     → "À propos"
//   path      → "Mon parcours" (education, experience, complement)
//   toolkit   → "Mes outils"
//   learning  → "Toujours apprendre"
//   contact   → "Discutons"
//   footer    → pied de page
// IMPORTANT : fr.json et en.json doivent avoir EXACTEMENT les mêmes clés,
// sinon une section plante quand on change de langue.
//
// COMMENT L'UTILISER DANS UN COMPOSANT :
//   import { useLang } from "../i18n/LangContext";
//   const { t } = useLang();
//   <h2>{t.works.titleBefore}</h2>
// =====================================================================

import { createContext, useContext, useEffect, useState } from "react";
import fr from "../../fr.json";
import en from "../../en.json";

// Un dictionnaire { code de langue → textes } : facile d'ajouter une 3e langue plus tard.
const TEXTES = { fr, en };

// Le "contexte" est comme une boîte partagée que tous les composants peuvent ouvrir.
const LangContext = createContext(null);

// Le Provider enveloppe l'application (voir main.jsx) et remplit la boîte.
export function LangProvider({ children }) {
  // La langue courante : "fr" par défaut.
  const [lang, setLang] = useState("fr");

  // Les textes de la langue courante (t = "textes").
  const t = TEXTES[lang];

  // Passe de fr à en, et inversement. Utilisé par le bouton de langue.
  const toggleLang = () => setLang((l) => (l === "fr" ? "en" : "fr"));

  // À chaque changement de langue, on met aussi à jour la page elle-même :
  // - <html lang="…"> aide les lecteurs d'écran et le navigateur (traduction auto)
  // - <title> et la meta description viennent du JSON
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

// Le hook que les composants utilisent pour lire la langue et les textes.
// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  // Si on oublie d'envelopper l'app dans <LangProvider>, on le dit clairement.
  if (!ctx) throw new Error("useLang doit être utilisé dans <LangProvider>");
  return ctx;
}
