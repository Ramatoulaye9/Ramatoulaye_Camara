# Mon portfolio ✨

> *Imaginer. Concevoir. Donner vie.*

Bonjour, je suis **Ramatoulaye Camara**, développeuse Frontend en Guinée. J'aime imaginer de belles choses et leur donner vie : je dessine d'abord mes interfaces sur Figma, puis je les transforme en sites React.

Ce dépôt, c'est mon portfolio. Je l'ai pensé comme un petit espace à mon image, avec du violet, des notes manuscrites et des détails qui bougent, plutôt que comme un modèle trouvé en ligne.


<!-- English summary -->
## 🇬🇧 English

Frontend Developer portfolio presenting Ramatoulaye Camara's projects, journey, skills and ways of working. The website is built with React, Tailwind CSS and Motion, and is available in French and English.

🌐 [View the portfolio](https://ramatoulaye-camara.vercel.app/)

<!-- Fin du résumé anglais -->

## Pourquoi ce projet

Un portfolio, c'est souvent la première chose qu'on voit de moi. Je voulais qu'il raconte mon parcours (mes stages, mes projets, ma formation) et qu'il montre ma façon de travailler : prendre le temps de concevoir avant de coder.

J'ai dessiné la maquette sur Figma, puis je l'ai construite en React, Tailwind CSS et Motion. C'est aussi mon terrain d'entraînement : j'y consolide ce que j'apprends et j'y teste de nouvelles idées d'animation.

## Ce que vous y trouverez

- **Accueil** : mon illustration, entourée de notes manuscrites qui racontent les étapes d'un projet (croquis, prototype, code, site vivant).
- **Réalisations** : mes projets, avec captures d'écran, mon rôle, les technologies utilisées et les liens (site, GitHub, design Figma).
- **Ce que j'aime créer** : UI design, Figma vers React, création de sites web.
- **Parcours** : mes expériences, mes stages et ma formation à Keyce Academy.
- **Boîte à outils** : les outils qui donnent vie à mes idées.
- **Apprentissage** : ce que j'explore en ce moment, comme mon anglais professionnel et Next.js.
- **Contact** : pour échanger sur un projet.

## Ma façon de travailler

Je suis la même devise pour mes projets et pour celui-ci :

1. **Imaginer** : une idée, un croquis.
2. **Concevoir** : la maquette et le prototype sur Figma.
3. **Donner vie** : le code, en React et Tailwind CSS.

## Technologies

- React 19
- Vite 8
- Tailwind CSS 4
- Motion (animations)
- React Router DOM
- React Icons
- ESLint

## Lancer le projet en local

Prérequis : Node.js 20 ou une version plus récente.

```bash
npm install
npm run dev
```

Le serveur local est généralement disponible sur `http://localhost:5173`.

Autres commandes utiles :

```bash
npm run build    # Génère le dossier dist
npm run lint     # Vérifie le code avec ESLint
npm run preview  # Aperçu local de la version compilée
```

## Structure du projet

```text
src/
├── animations/       # Composants et hooks d'animation
├── assets/           # Images et illustrations
├── composants/       # Sections du portfolio
├── i18n/             # Gestion du changement de langue
├── pages/            # Pages de l'application
├── App.jsx
└── index.css

fr.json               # Textes français
en.json               # Textes anglais
```

## Français et anglais

Tous les textes du site vivent dans `fr.json` et `en.json`. Quand j'ajoute ou je modifie une phrase, je le fais dans les deux fichiers : ils doivent toujours avoir exactement les mêmes clés, sinon le changement de langue casse.

## Déploiement sur Render

Le projet se déploie comme **Static Site**.

- Build Command : `npm install && npm run build`
- Publish Directory : `dist`
- Rewrite/Redirect : `/*` vers `/index.html` avec le statut `Rewrite`

## Me contacter

Je suis ouverte aux missions freelance comme aux postes. Si mon travail vous plaît ou si vous avez une idée à concrétiser, écrivez-moi :

- Email : `ramatoulaye9@gmail.com`
- LinkedIn : https://www.linkedin.com/in/ramatoulaye-camara-832022355
- GitHub : https://github.com/Ramatoulaye9

Merci d'avoir pris le temps de passer par ici 💜

**Ramatoulaye Camara**