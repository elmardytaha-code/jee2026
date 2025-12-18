import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BillingService } from '../../services/billing.service';
import { Bill } from '../../models/models';

@Component({
    selector: 'app-bills',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-header">
      <h1 class="page-title">🧾 Gestion des Factures</h1>
      <p class="page-subtitle">Historique complet des factures</p>
    </div>

    <div class="row mb-4">
      <div class="col-md-4">
        <div class="card stat-card">
          <div class="stat-value">{{ bills.length }}</div>
          <div class="stat-label">Total Factures</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        📋 Liste des Factures
      </div>
      <div class="card-body">
        <div *ngIf="loading" class="loading-spinner">
          <div class="spinner"></div>
        </div>
        
        <table *ngIf="!loading" class="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Client</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let bill of bills">
              <td>
                <span class="badge bg-primary">{{ bill.id }}</span>
              </td>
              <td>{{ bill.billingDate | date:'dd/MM/yyyy' }}</td>
              <td>
                <span *ngIf="bill.customer">{{ bill.customer.name }}</span>
                <span *ngIf="!bill.customer" class="badge bg-secondary">ID: {{ bill.customerId }}</span>
              </td>
              <td>
                <a [routerLink]="['/bills', bill.id]" class="btn btn-info btn-sm">
                  👁️ Détails
                </a>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="!loading && bills.length === 0" class="empty-state">
          <p>Aucune facture trouvée</p>
        </div>
      </div>
    </div>
  `
})
export class BillsComponent implements OnInit {
    bills: Bill[] = [];
    loading = true;

    constructor(private billingService: BillingService) { }

    ngOnInit(): void {
        this.loadBills();
    }

    loadBills(): void {
        this.billingService.getBills().subscribe({
            next: (data) => {
                this.bills = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading bills:', err);
                this.loading = false;
            }
        });
    }
}
