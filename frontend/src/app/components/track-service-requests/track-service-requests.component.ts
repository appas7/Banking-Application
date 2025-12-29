import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-track-service-requests',
  template: `
    <div class="navbar">
      <h1>Track Service Requests</h1>
      <div class="nav-links">
        <a routerLink="/customer-dashboard">Back to Dashboard</a>
        <button (click)="logout()">Logout</button>
      </div>
    </div>
    <div class="container">
      <div class="card">
        <h2>Service Requests</h2>
        <table>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Service Type</th>
              <th>Account Number</th>
              <th>Request Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let request of requests">
              <td>{{ request.serviceRequestId }}</td>
              <td>{{ request.serviceType }}</td>
              <td>{{ request.accountNumber }}</td>
              <td>{{ request.requestDate | date }}</td>
              <td>
                <span [ngStyle]="{'color': request.status === 'APPROVED' ? 'green' : request.status === 'REJECTED' ? 'red' : 'orange'}">
                  {{ request.status }}
                </span>
              </td>
            </tr>
            <tr *ngIf="requests.length === 0">
              <td colspan="5" style="text-align: center;">No service requests found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: []
})
export class TrackServiceRequestsComponent implements OnInit {
  requests: any[] = [];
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
      this.loadRequests();
    }
  }

  loadRequests() {
    this.customerService.getServiceRequests(this.user.customerId).subscribe(
      (data: any) => {
        this.requests = data;
      }
    );
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/customer-login']);
  }
}

