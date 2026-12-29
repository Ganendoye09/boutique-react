import type { LignePanier } from "../types.ts";
import { formatPrix } from "../outils.ts";
import { totalPanier } from "../panier.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      {lignes.length === 0 && <p>Votre panier est vide.</p>}
      <ul>
        {lignes.map(({ produit, quantite }) => (
          <li key={produit.id}>
            {quantite} x {produit.nom} : {formatPrix(produit.prix * quantite)}{" "}
            <button type="button" onClick={() => onRetirer(produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}