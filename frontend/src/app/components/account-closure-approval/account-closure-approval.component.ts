import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-account-closure-approval',
  template: `
    <div class="navbar">
      <h1>Account Closure Approval</h1>
      <div class="nav-links">
        <a routerLink="/admin-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Account Closure Requests</h2>
        <table>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Account Number</th>
              <th>Reason</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let request of requests">
              <td>{{ request.closureRequestId }}</td>
              <td>{{ request.accountNumber }}</td>
              <td>{{ request.reason }}</td>
              <td>{{ request.requestDate | date }}</td>
              <td>{{ request.status }}</td>
              <td>
                <button *ngIf="request.status === 'PENDING'" 
                        class="btn btn-success" 
                        (click)="approveRequest(request.closureRequestId, 'APPROVE')"
                        style="margin-right: 10px;">Approve</button>
                <button *ngIf="request.status === 'PENDING'" 
                        class="btn btn-danger" 
                        (click)="approveRequest(request.closureRequestId, 'REJECT')">Reject</button>
              </td>
            </tr>
            <tr *ngIf="requests.length === 0">
              <td colspan="6" style="text-align: center;">No closure requests found</td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="message" [ngClass]="messageType" style="margin-top: 15px;">{{ message }}</div>
      </div>
    </div>
  `,
  styles: []
})
export class AccountClosureApprovalComponent implements OnInit {
  requests: any[] = [];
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
    } else {
      this.loadRequests();
    }
  }

  loadRequests() {
    this.adminService.getAllClosureRequests().subscribe(
      (data: any) => {
        this.requests = data;
      }
    );
  }

  approveRequest(requestId: number, action: string) {
    this.adminService.approveClosureRequest(requestId, action).subscribe(
      (response: any) => {
        this.message = response.message || 'Request processed successfully';
        this.messageType = 'success';
        this.loadRequests();
      },
      (error: any) => {
        this.message = error.error?.message || 'Failed to process request';
        this.messageType = 'error';
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin-login']);
  }
}

