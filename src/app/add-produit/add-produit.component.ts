import { Component } from '@angular/core';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-add-produit',
  standalone: false,
  styleUrl: './add-produit.component.css',
  templateUrl: './add-produit.component.html',
})
export class AddProduitComponent {
  newProduit = new Produit();

  constructor(private produitService: ProduitService) {}

  get dateCreationInput(): string {
    const date = this.newProduit.dateCreation;
    return `${date.getFullYear()}-${this.pad(date.getMonth() + 1)}-${this.pad(date.getDate())}`;
  }

  setDateCreation(value: string): void {
    if (value) {
      const [year, month, day] = value.split('-').map(Number);
      this.newProduit.dateCreation = new Date(year, month - 1, day);
    }
  }

  addProduit(): void {
    this.produitService.ajouterProduit(this.newProduit);
    this.newProduit = new Produit();
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
