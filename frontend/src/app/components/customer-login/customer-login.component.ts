import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-login',
  template: `
    <div class="container">
      <div class="card" style="max-width: 400px; margin: 100px auto;">
        <h2 style="text-align: center; margin-bottom: 30px; color: #667eea;">Customer Login</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="loginData.email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="loginData.password" name="password" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
          <p style="text-align: center; margin-top: 20px;">
            Don't have an account? <a routerLink="/customer-register" style="color: #667eea;">Register</a>
          </p>
          <p style="text-align: center; margin-top: 10px;">
            <a routerLink="/admin-login" style="color: #667eea;">Admin Login</a>
          </p>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class CustomerLoginComponent {
  loginData: any = {};
  message: string = '';
  messageType: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.authService.customerLogin(this.loginData).subscribe(
      (response: any) => {
        this.authService.setUser(response, 'CUSTOMER');
        this.router.navigate(['/customer-dashboard']);
      },
      (error: any) => {
        this.message = error.error?.message || 'Login failed';
        this.messageType = 'error';
      }
    );
  }
}

