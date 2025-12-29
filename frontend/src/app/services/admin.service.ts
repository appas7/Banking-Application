import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8000/api/admin';

  constructor(private http: HttpClient) { }

  getAllClosureRequests(): Observable<any> {
    return this.http.get(`${this.apiUrl}/closure-requests`);
  }

  approveClosureRequest(requestId: number, action: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/closure-requests/${requestId}?action=${action}`, {});
  }

  getAllServiceRequests(): Observable<any> {
    return this.http.get(`${this.apiUrl}/service-requests`);
  }

  updateServiceRequest(requestId: number, action: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/service-requests/${requestId}?action=${action}`, {});
  }

  addBiller(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/billers`, data);
  }

  addLoanProduct(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/loan-products`, data);
  }

  getAllLoanProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/loan-products`);
  }
}

