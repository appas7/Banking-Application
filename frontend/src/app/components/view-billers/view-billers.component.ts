import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-view-billers',
  template: `
    <div class="navbar">
      <h1>View Billers</h1>
      <div class="nav-links">
        <a routerLink="/customer-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Your Billers</h2>
        <table>
          <thead>
            <tr>
              <th>Biller ID</th>
              <th>Biller Name</th>
              <th>Biller Type</th>
              <th>Biller Account Number</th>
              <th>Added Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let biller of billers">
              <td>{{ biller.billerId }}</td>
              <td>{{ biller.billerName }}</td>
              <td>{{ biller.billerType }}</td>
              <td>{{ biller.billerAccountNumber }}</td>
              <td>{{ biller.addedDate | date }}</td>
              <td>{{ biller.status }}</td>
            </tr>
            <tr *ngIf="billers.length === 0">
              <td colspan="6" style="text-align: center;">No billers found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: []
})
export class ViewBillersComponent implements OnInit {
  billers: any[] = [];
  user: any = {};

  constructor(
    private customerService: CustomerService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user || this.authService.getRole() !== 'CUSTOMER') {
      this.router.navigate(['/customer-login']);
    } else {
      this.loadBillers();
    }
  }

  loadBillers() {
    this.customerService.getBillers(this.user.customerId).subscribe(
      (data: any) => {
        this.billers = data;
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

