// Point d'entrée de l'application : c'est ici que React "s'accroche" à la page (div#root).
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { LangProvider } from "./i18n/LangContext.jsx";
import { MotionConfig } from "motion/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* LangProvider : rend la langue et les textes accessibles dans tout le site (useLang) */}
      <LangProvider>
        {/* MotionConfig reducedMotion="user" : si le visiteur a activé "réduire les animations"
            dans son système, Motion supprime les mouvements (déplacements, zooms…) et ne garde
            que de simples fondus. Une règle d'accessibilité importante pour un portfolio. */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
);
