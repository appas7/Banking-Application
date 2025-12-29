import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-change-password',
  template: `
    <div class="navbar">
      <h1>Change Password</h1>
      <div class="nav-links">
        <a routerLink="/customer-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card" style="max-width: 500px; margin: 50px auto;">
        <h2>Change Password</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="changePasswordData.email" name="email" required>
          </div>
          <div class="form-group">
            <label>Old Password</label>
            <input type="password" [(ngModel)]="changePasswordData.oldPassword" name="oldPassword" required>
          </div>
          <div class="form-group">
            <label>New Password</label>
            <input type="password" [(ngModel)]="changePasswordData.newPassword" name="newPassword" required>
          </div>
          <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" [(ngModel)]="changePasswordData.confirmPassword" name="confirmPassword" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Change Password</button>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class ChangePasswordComponent implements OnInit {
  changePasswordData: any = {};
  message: string = '';
  messageType: string = '';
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
      this.changePasswordData.email = this.user.email;
    }
  }

  onSubmit() {
    this.customerService.changePassword(this.changePasswordData).subscribe(
      (response: any) => {
        this.message = response.message || 'Password changed successfully';
        this.messageType = 'success';
      },
      (error: any) => {
        this.message = error.error?.message || 'Failed to change password';
        this.messageType = 'error';
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

