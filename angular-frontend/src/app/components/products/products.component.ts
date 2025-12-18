import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-header">
      <h1 class="page-title">📦 Gestion des Produits</h1>
      <p class="page-subtitle">Inventaire complet des produits disponibles</p>
    </div>

    <div class="row mb-4">
      <div class="col-md-4">
        <div class="card stat-card">
          <div class="stat-value">{{ products.length }}</div>
          <div class="stat-label">Total Produits</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card stat-card">
          <div class="stat-value">{{ getTotalStock() }}</div>
          <div class="stat-label">Stock Total</div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card stat-card">
          <div class="stat-value">{{ getTotalValue() | number:'1.2-2' }} DH</div>
          <div class="stat-label">Valeur Totale</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        📋 Liste des Produits
      </div>
      <div class="card-body">
        <div *ngIf="loading" class="loading-spinner">
          <div class="spinner"></div>
        </div>
        
        <table *ngIf="!loading" class="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td>
                <span class="badge bg-primary">{{ product.id }}</span>
              </td>
              <td>{{ product.name }}</td>
              <td>
                <span class="badge bg-success">{{ product.price | number:'1.2-2' }} DH</span>
              </td>
              <td>
                <span [class]="'badge ' + (product.quantity > 10 ? 'bg-success' : 'bg-warning')">
                  {{ product.quantity }}
                </span>
              </td>
              <td>
                <button class="btn btn-info btn-sm">
                  👁️ Voir
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="!loading && products.length === 0" class="empty-state">
          <p>Aucun produit trouvé</p>
        </div>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
    products: Product[] = [];
    loading = true;

    constructor(private productService: ProductService) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.productService.getProducts().subscribe({
            next: (data) => {
                this.products = data._embedded?.products || [];
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading products:', err);
                this.loading = false;
            }
        });
    }

    getTotalStock(): number {
        return this.products.reduce((sum, p) => sum + p.quantity, 0);
    }

    getTotalValue(): number {
        return this.products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    }
}
