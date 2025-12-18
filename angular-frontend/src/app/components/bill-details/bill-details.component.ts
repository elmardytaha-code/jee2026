import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BillingService } from '../../services/billing.service';
import { Bill } from '../../models/models';

@Component({
    selector: 'app-bill-details',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-header">
      <a routerLink="/bills" class="btn btn-primary mb-3">
        ← Retour aux factures
      </a>
      <h1 class="page-title">🧾 Détails de la Facture #{{ bill?.id }}</h1>
      <p class="page-subtitle">Informations complètes de la facture</p>
    </div>

    <div *ngIf="loading" class="loading-spinner">
      <div class="spinner"></div>
    </div>

    <div *ngIf="!loading && bill" class="row">
      <div class="col-md-4 mb-4">
        <div class="card">
          <div class="card-header">📝 Informations Facture</div>
          <div class="card-body">
            <p><strong>ID:</strong> {{ bill.id }}</p>
            <p><strong>Date:</strong> {{ bill.billingDate | date:'dd/MM/yyyy HH:mm' }}</p>
            <p><strong>Total:</strong> 
              <span class="badge bg-success fs-5">{{ getTotal() | number:'1.2-2' }} DH</span>
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="card">
          <div class="card-header">👤 Informations Client</div>
          <div class="card-body" *ngIf="bill.customer">
            <p><strong>ID:</strong> {{ bill.customer.id }}</p>
            <p><strong>Nom:</strong> {{ bill.customer.name }}</p>
            <p><strong>Email:</strong> {{ bill.customer.email }}</p>
          </div>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="card stat-card">
          <div class="stat-value">{{ bill.productItems?.length || 0 }}</div>
          <div class="stat-label">Articles</div>
        </div>
      </div>

      <div class="col-12">
        <div class="card">
          <div class="card-header">📦 Produits de la facture</div>
          <div class="card-body">
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>ID Produit</th>
                  <th>Nom</th>
                  <th>Prix Unitaire</th>
                  <th>Quantité</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let item of bill.productItems">
                  <td>
                    <span class="badge bg-primary">{{ item.productId }}</span>
                  </td>
                  <td>{{ item.product?.name || 'N/A' }}</td>
                  <td>{{ item.price | number:'1.2-2' }} DH</td>
                  <td>{{ item.quantity }}</td>
                  <td>
                    <span class="badge bg-success">
                      {{ item.price * item.quantity | number:'1.2-2' }} DH
                    </span>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" class="text-end"><strong>Total Général:</strong></td>
                  <td>
                    <span class="badge bg-primary fs-5">{{ getTotal() | number:'1.2-2' }} DH</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="!loading && !bill" class="empty-state">
      <p>Facture non trouvée</p>
    </div>
  `
})
export class BillDetailsComponent implements OnInit {
    bill: Bill | null = null;
    loading = true;

    constructor(
        private route: ActivatedRoute,
        private billingService: BillingService
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadBill(+id);
        }
    }

    loadBill(id: number): void {
        this.billingService.getFullBill(id).subscribe({
            next: (data) => {
                this.bill = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading bill:', err);
                this.loading = false;
            }
        });
    }

    getTotal(): number {
        if (!this.bill?.productItems) return 0;
        return this.bill.productItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
}
