import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/models';

@Component({
    selector: 'app-customers',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-header">
      <h1 class="page-title">👥 Gestion des Clients</h1>
      <p class="page-subtitle">Liste complète des clients enregistrés</p>
    </div>

    <div class="row mb-4">
      <div class="col-md-4">
        <div class="card stat-card">
          <div class="stat-value">{{ customers.length }}</div>
          <div class="stat-label">Total Clients</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        📋 Liste des Clients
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
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let customer of customers">
              <td>
                <span class="badge bg-primary">{{ customer.id }}</span>
              </td>
              <td>{{ customer.name }}</td>
              <td>{{ customer.email }}</td>
              <td>
                <button class="btn btn-info btn-sm me-2">
                  👁️ Voir
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="!loading && customers.length === 0" class="empty-state">
          <p>Aucun client trouvé</p>
        </div>
      </div>
    </div>
  `
})
export class CustomersComponent implements OnInit {
    customers: Customer[] = [];
    loading = true;

    constructor(private customerService: CustomerService) { }

    ngOnInit(): void {
        this.loadCustomers();
    }

    loadCustomers(): void {
        this.customerService.getCustomers().subscribe({
            next: (data) => {
                this.customers = data._embedded?.customers || [];
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading customers:', err);
                this.loading = false;
            }
        });
    }
}
