import { Injectable } from '@angular/core';
import { Produit } from '../model/produit.model';

@Injectable({
  providedIn: 'root',
})
export class ProduitService {
  produits: Produit[] = [
    {
      idProduit: 1,
      nomProduit: 'PC Asus',
      prixProduit: 3000.6,
      dateCreation: new Date(2021, 0, 14),
    },
    {
      idProduit: 2,
      nomProduit: 'Imprimante Epson',
      prixProduit: 450,
      dateCreation: new Date(2020, 11, 17),
    },
    {
      idProduit: 3,
      nomProduit: 'Tablette Samsung',
      prixProduit: 900.123,
      dateCreation: new Date(2024, 1, 20),
    },
  ];

  listeProduits(): Produit[] {
    return this.produits;
  }

  ajouterProduit(produit: Produit): void {
    this.produits.push(produit);
    this.trierProduits();
  }

  supprimerProduit(produit: Produit): void {
    const index = this.produits.indexOf(produit, 0);
    if (index > -1) {
      this.produits.splice(index, 1);
    }
  }

  consulterProduit(id: number): Produit | undefined {
    return this.produits.find((produit) => produit.idProduit === id);
  }

  updateProduit(produit: Produit): void {
    this.supprimerProduit(produit);
    this.ajouterProduit(produit);
    this.trierProduits();
  }

  trierProduits(): void {
    this.produits.sort((a, b) => a.idProduit - b.idProduit);
  }
}
