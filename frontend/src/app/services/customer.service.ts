import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = 'http://localhost:8000/api/customer';

  constructor(private http: HttpClient) { }

  changePassword(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/change-password`, data);
  }

  requestAccountClosure(customerId: number, data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/${customerId}/account-closure-request`, data);
  }

  getAccountClosureRequests(customerId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${customerId}/account-closure-requests`);
  }

  getServiceRequests(customerId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${customerId}/service-requests`);
  }

  getBillers(customerId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${customerId}/billers`);
  }

  getLoanProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/loan-products`);
  }

  getCustomer(customerId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${customerId}`);
  }
}

