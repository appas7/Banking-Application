import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="navbar">
      <h1>Online Banking - Admin Dashboard</h1>
      <div class="nav-links">
        <span>Welcome, Admin</span>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Admin Services</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px;">
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('account-closure-approval')">
            <h3>Account Closure Approval</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('view-service-requests')">
            <h3>View Service Requests</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('add-biller')">
            <h3>Add Biller</h3>
          </div>
          <div class="card" style="cursor: pointer; text-align: center;" (click)="navigate('add-loan-product')">
            <h3>Add Loan Product</h3>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AdminDashboardComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    if (!this.authService.isLoggedIn() || this.authService.getRole() !== 'ADMIN') {
      this.router.navigate(['/admin-login']);
    }
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin-login']);
  }
}

