// =====================================================================
// config.js : les "réglages" d'animation partagés par tout le site.
// Changer une valeur ici change le rythme de TOUT le portfolio
// (plus lent, plus nerveux, plus rebondissant…).
// =====================================================================

// Courbe d'accélération : démarre vite puis freine très doucement (effet "soyeux").
export const EASE = [0.22, 1, 0.36, 1];

// Ressorts : l'élément arrive avec un petit rebond, comme un objet réel.
// stiffness = raideur (grand = rapide), damping = amorti (petit = plus de rebonds)
export const SPRING_DOUX = { type: "spring", stiffness: 110, damping: 16 };
export const SPRING_VIF = { type: "spring", stiffness: 320, damping: 20 };
export const SPRING_REBOND = { type: "spring", stiffness: 180, damping: 11 };

// Quand une animation se déclenche au défilement :
// - once: false  → elle rejoue chaque fois qu'on revient sur l'élément (à la descente ET à la remontée)
// - amount       → part de l'élément qui doit être visible (0.25 = un quart)
// - margin       → on attend que l'élément soit un peu entré dans l'écran (8 % depuis le haut/bas)
export const VIEWPORT = { once: false, amount: 0.25, margin: "-8% 0px" };

// Un conteneur qui fait apparaître ses enfants l'un après l'autre.
// pas = délai entre deux enfants (en secondes), delai = attente avant le premier.
// Les enfants doivent utiliser des "variants" hidden / visible (ex. ITEM_HAUT ci-dessous).
export const liste = (pas = 0.08, delai = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: pas, delayChildren: delai } },
});

// Un enfant de liste qui monte en apparaissant.
export const ITEM_HAUT = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// Un enfant de liste qui "pop" (grossit avec un ressort).
export const ITEM_POP = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: SPRING_REBOND },
};
