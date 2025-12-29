import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-dashboard',
  template: `
    <div class="navbar">
      <h1>Online Banking - Customer Dashboard</h1>
      <div class="nav-links">
        <span>Welcome, {{ user?.fullName || user?.email }}</span>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Customer Services</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px;">
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('change-password')">
            <h3>Change Password</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('account-closure-request')">
            <h3>Account Closure Request</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('track-service-requests')">
            <h3>Track Service Requests</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('view-billers')">
            <h3>View Billers</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('browse-loan-products')">
            <h3>Browse Loan Products</h3>
          </div>
        </div>
        <div class="card" style="margin-top: 20px;">
          <h3>Account Information</h3>
          <p><strong>Account Number:</strong> {{ user?.accountNumber }}</p>
          <p><strong>Email:</strong> {{ user?.email }}</p>
          <p><strong>Full Name:</strong> {{ user?.fullName }}</p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CustomerDashboardComponent implements OnInit {
  user: any = {};

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user || this.authService.getRole() !== 'CUSTOMER') {
      this.router.navigate(['/customer-login']);
    }
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

