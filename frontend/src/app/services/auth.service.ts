import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  registerCustomer(customerData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/customer/register`, customerData);
  }

  customerLogin(loginData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/customer/login`, loginData);
  }

  adminLogin(loginData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/login`, loginData);
  }

  setUser(user: any, role: string): void {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', role);
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }
}

