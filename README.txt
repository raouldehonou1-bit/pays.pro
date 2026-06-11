============================================================
PROJET 01 : RECHERCHE DE PAYS (World Finder)
============================================================

📌 OBJECTIF DU PROJET :
Créer une application web simple et interactive qui permet à l'utilisateur 
de rechercher n'importe quel pays du globe (en tapant son nom en français 
ou en anglais) afin d'afficher instantanément sa fiche d'identité : 
nom, capitale, population formatée, région, sous-région, devise et drapeau.

🧠 CE QUE J'AI APPRIS :
1. Envoyer une requête HTTP asynchrone avec la fonction native 'fetch()'.
2. Utiliser le endpoint '/translation/' de Rest Countries pour gérer la recherche multi-langues.
3. Sécuriser les données dynamiques instables avec l'opérateur '?.' (Optional Chaining) et Object.keys().
4. Gérer les états de l'application en affichant/cachant un message de chargement (Loader) grâce à '.finally()'.
5. Styliser une interface brute pour la transformer en carte d'information (Card) moderne et centrée.