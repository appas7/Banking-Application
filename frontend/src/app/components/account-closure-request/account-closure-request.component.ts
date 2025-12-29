import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-account-closure-request',
  template: `
    <div class="navbar">
      <h1>Account Closure Request</h1>
      <div class="nav-links">
        <a routerLink="/customer-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card" style="max-width: 600px; margin: 50px auto;">
        <h2>Request Account Closure</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Account Number</label>
            <input type="text" [(ngModel)]="requestData.accountNumber" name="accountNumber" required>
          </div>
          <div class="form-group">
            <label>Reason</label>
            <textarea [(ngModel)]="requestData.reason" name="reason" rows="4" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Submit Request</button>
          <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
        </form>
      </div>
      <div class="card" style="margin-top: 30px;">
        <h2>Previous Requests</h2>
        <table>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Account Number</th>
              <th>Reason</th>
              <th>Request Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let request of requests">
              <td>{{ request.closureRequestId }}</td>
              <td>{{ request.accountNumber }}</td>
              <td>{{ request.reason }}</td>
              <td>{{ request.requestDate | date }}</td>
              <td>{{ request.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: []
})
export class AccountClosureRequestComponent implements OnInit {
  requestData: any = {};
  message: string = '';
  messageType: string = '';
  user: any = {};
  requests: any[] = [];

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
      this.loadRequests();
    }
  }

  loadRequests() {
    this.customerService.getAccountClosureRequests(this.user.customerId).subscribe(
      (data: any) => {
        this.requests = data;
      }
    );
  }

  onSubmit() {
    this.customerService.requestAccountClosure(this.user.customerId, this.requestData).subscribe(
      (response: any) => {
        this.message = response.message || 'Request submitted successfully';
        this.messageType = 'success';
        this.requestData = {};
        this.loadRequests();
      },
      (error: any) => {
        this.message = error.error?.message || 'Failed to submit request';
        this.messageType = 'error';
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

