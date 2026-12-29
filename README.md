# boutique-react

Mini-boutique (catalogue, recherche, filtre, panier) en React et TypeScript.

    npm install
    npm run dev

## Comparaison des deux ateliers

**1. Appels à afficherPanier() et afficherCatalogue()**
Atelier 1 : 5 appels à afficherPanier() et 2 appels directs à afficherCatalogue() (qui sert aussi deux fois d'écouteur). Atelier 2 : aucun, React réaffiche la page quand un état change.

**2. Fichiers identiques**
types.ts, catalogue.ts, outils.ts, panier.ts et style.css. Les quatre premiers ne contiennent que des données et des calculs, sans affichage. Le style reste le même car les noms de classes sont conservés.

**3. Un avantage et une difficulté**
Avantage : je ne mets plus la page à jour à la main, React réaffiche tout seul le compteur, le panier et le catalogue quand un état change. Difficulté : faire passer les fonctions comme `onAjouter` d'un composant à l'autre (App → Catalogue → CarteProduit)