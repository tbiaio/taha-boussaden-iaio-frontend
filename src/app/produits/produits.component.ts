import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-produits',
  standalone: false,
  styleUrl: './produits.component.css',
  templateUrl: './produits.component.html',
})
export class ProduitsComponent implements OnInit {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.produits = this.produitService.listeProduits();
  }

  supprimerProduit(produit: Produit): void {
    const confirmation = window.confirm('Etes-vous sûr ?');
    if (confirmation) {
      this.produitService.supprimerProduit(produit);
    }
  }
}
