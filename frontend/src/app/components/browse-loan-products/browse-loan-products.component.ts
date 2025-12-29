import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-browse-loan-products',
  template: `
    <div class="navbar">
      <h1>Browse Loan Products</h1>
      <div class="nav-links">
        <a routerLink="/customer-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Available Loan Products</h2>
        <table>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Loan Type</th>
              <th>Interest Rate (%)</th>
              <th>Minimum Amount</th>
              <th>Maximum Amount</th>
              <th>Tenure (Years)</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td>{{ product.productId }}</td>
              <td>{{ product.loanType }}</td>
              <td>{{ product.interestRate }}</td>
              <td>{{ product.minimumAmount | currency }}</td>
              <td>{{ product.maximumAmount | currency }}</td>
              <td>{{ product.tenureYears }}</td>
            </tr>
            <tr *ngIf="products.length === 0">
              <td colspan="6" style="text-align: center;">No loan products available</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: []
})
export class BrowseLoanProductsComponent implements OnInit {
  products: any[] = [];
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
      this.loadProducts();
    }
  }

  loadProducts() {
    this.customerService.getLoanProducts().subscribe(
      (data: any) => {
        this.products = data;
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

