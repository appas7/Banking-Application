import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-add-loan-product',
  template: `
    <div class="navbar">
      <h1>Add Loan Product</h1>
      <div class="nav-links">
        <a routerLink="/admin-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card" style="max-width: 600px; margin: 50px auto;">
        <h2>Add New Loan Product</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Loan Type</label>
            <select [(ngModel)]="productData.loanType" name="loanType" required>
              <option value="">Select Type</option>
              <option value="HOME">Home</option>
              <option value="PERSONAL">Personal</option>
              <option value="EDUCATION">Education</option>
              <option value="VEHICLE">Vehicle</option>
            </select>
          </div>
          <div class="form-group">
            <label>Interest Rate (%)</label>
            <input type="number" step="0.01" [(ngModel)]="productData.interestRate" name="interestRate" required>
          </div>
          <div class="form-group">
            <label>Minimum Amount</label>
            <input type="number" [(ngModel)]="productData.minimumAmount" name="minimumAmount" required>
          </div>
          <div class="form-group">
            <label>Maximum Amount</label>
            <input type="number" [(ngModel)]="productData.maximumAmount" name="maximumAmount" required>
          </div>
          <div class="form-group">
            <label>Tenure (Years)</label>
            <input type="number" [(ngModel)]="productData.tenureYears" name="tenureYears" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Add Loan Product</button>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class AddLoanProductComponent implements OnInit {
  productData: any = {};
  message: string = '';
  messageType: string = '';

  constructor(
    private adminService: AdminService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    if (!this.authService.isLoggedIn() || this.authService.getRole() !== 'ADMIN') {
      this.router.navigate(['/admin-login']);
    }
  }

  onSubmit() {
    this.adminService.addLoanProduct(this.productData).subscribe(
      (response: any) => {
        this.message = response.message || 'Loan product added successfully';
        this.messageType = 'success';
        this.productData = {};
      },
      (error: any) => {
        this.message = error.error?.message || 'Failed to add loan product';
        this.messageType = 'error';
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin-login']);
  }
}

