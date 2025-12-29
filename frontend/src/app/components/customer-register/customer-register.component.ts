import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-register',
  template: `
    <div class="container">
      <div class="card" style="max-width: 500px; margin: 50px auto;">
        <h2 style="text-align: center; margin-bottom: 30px; color: #667eea;">Customer Registration</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" [(ngModel)]="customer.fullName" name="fullName" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="customer.email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="customer.password" name="password" required>
          </div>
          <div class="form-group">
            <label>Mobile Number</label>
            <input type="text" [(ngModel)]="customer.mobileNumber" name="mobileNumber">
          </div>
          <div class="form-group">
            <label>City</label>
            <input type="text" [(ngModel)]="customer.city" name="city">
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Register</button>
          <p style="text-align: center; margin-top: 20px;">
            Already have an account? <a routerLink="/customer-login" style="color: #667eea;">Login</a>
          </p>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class CustomerRegisterComponent {
  customer: any = {};
  message: string = '';
  messageType: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.registerCustomer(this.customer).subscribe(
      (response: any) => {
        this.message = `Registration successful! Account Number: ${response.accountNumber}`;
        this.messageType = 'success';
        setTimeout(() => {
          this.router.navigate(['/customer-login']);
        }, 2000);
      },
      (error: any) => {
        this.message = error.error?.message || 'Registration failed';
        this.messageType = 'error';
      }
    );
  }
}

