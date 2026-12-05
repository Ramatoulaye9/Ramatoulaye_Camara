// Définition des routes (pages) du site. Pour l'instant il n'y a qu'une page : la landing page.
// Les styles globaux sont dans index.css (App.css dupliquait l'import de Tailwind, il a été supprimé).
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <Routes>
      {/* "/" = page d'accueil */}
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
