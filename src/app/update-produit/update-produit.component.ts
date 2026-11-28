import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-update-produit',
  standalone: false,
  styles: [],
  templateUrl: './update-produit.component.html',
})
export class UpdateProduitComponent implements OnInit {
  currentProduit: Produit | undefined;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private produitService: ProduitService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.currentProduit = this.produitService.consulterProduit(id);
  }

  get dateCreationInput(): string {
    const date = this.currentProduit?.dateCreation;
    if (!date) {
      return '';
    }

    return `${date.getFullYear()}-${this.pad(date.getMonth() + 1)}-${this.pad(date.getDate())}`;
  }

  setDateCreation(value: string): void {
    if (value && this.currentProduit) {
      const [year, month, day] = value.split('-').map(Number);
      this.currentProduit.dateCreation = new Date(year, month - 1, day);
    }
  }

  updateProduit(): void {
    if (this.currentProduit) {
      this.produitService.updateProduit(this.currentProduit);
      this.router.navigate(['produits']);
    }
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
