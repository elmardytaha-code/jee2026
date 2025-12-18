import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bill } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class BillingService {
    private apiUrl = 'http://localhost:8888/billing-service/bills';

    constructor(private http: HttpClient) { }

    getBills(): Observable<Bill[]> {
        return this.http.get<Bill[]>(this.apiUrl);
    }

    getBillById(id: number): Observable<Bill> {
        return this.http.get<Bill>(`${this.apiUrl}/${id}`);
    }

    getFullBill(id: number): Observable<Bill> {
        return this.http.get<Bill>(`${this.apiUrl}/${id}/full`);
    }

    getBillsByCustomer(customerId: number): Observable<Bill[]> {
        return this.http.get<Bill[]>(`${this.apiUrl}/customer/${customerId}`);
    }
}
