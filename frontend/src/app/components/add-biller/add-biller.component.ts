import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-add-biller',
  template: `
    <div class="navbar">
      <h1>Add Biller</h1>
      <div class="nav-links">
        <a routerLink="/admin-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card" style="max-width: 600px; margin: 50px auto;">
        <h2>Add New Biller</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Customer ID</label>
            <input type="number" [(ngModel)]="billerData.customerId" name="customerId" required>
          </div>
          <div class="form-group">
            <label>Account Number</label>
            <input type="text" [(ngModel)]="billerData.accountNumber" name="accountNumber" required>
          </div>
          <div class="form-group">
            <label>Biller Name</label>
            <input type="text" [(ngModel)]="billerData.billerName" name="billerName" required>
          </div>
          <div class="form-group">
            <label>Biller Type</label>
            <select [(ngModel)]="billerData.billerType" name="billerType" required>
              <option value="">Select Type</option>
              <option value="ELECTRICITY">Electricity</option>
              <option value="WATER">Water</option>
              <option value="GAS">Gas</option>
              <option value="MOBILE">Mobile</option>
            </select>
          </div>
          <div class="form-group">
            <label>Biller Account Number</label>
            <input type="text" [(ngModel)]="billerData.billerAccountNumber" name="billerAccountNumber" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Add Biller</button>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class AddBillerComponent implements OnInit {
  billerData: any = {};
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
    this.adminService.addBiller(this.billerData).subscribe(
      (response: any) => {
        this.message = response.message || 'Biller added successfully';
        this.messageType = 'success';
        this.billerData = {};
      },
      (error: any) => {
        this.message = error.error?.message || 'Failed to add biller';
        this.messageType = 'error';
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin-login']);
  }
}

