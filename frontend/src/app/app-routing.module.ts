import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerRegisterComponent } from './components/customer-register/customer-register.component';
import { CustomerLoginComponent } from './components/customer-login/customer-login.component';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';
import { CustomerDashboardComponent } from './components/customer-dashboard/customer-dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { AccountClosureRequestComponent } from './components/account-closure-request/account-closure-request.component';
import { TrackServiceRequestsComponent } from './components/track-service-requests/track-service-requests.component';
import { ViewBillersComponent } from './components/view-billers/view-billers.component';
import { BrowseLoanProductsComponent } from './components/browse-loan-products/browse-loan-products.component';
import { AccountClosureApprovalComponent } from './components/account-closure-approval/account-closure-approval.component';
import { ViewServiceRequestsComponent } from './components/view-service-requests/view-service-requests.component';
import { AddBillerComponent } from './components/add-biller/add-biller.component';
import { AddLoanProductComponent } from './components/add-loan-product/add-loan-product.component';

const routes: Routes = [
  { path: '', redirectTo: '/customer-login', pathMatch: 'full' },
  { path: 'customer-register', component: CustomerRegisterComponent },
  { path: 'customer-login', component: CustomerLoginComponent },
  { path: 'admin-login', component: AdminLoginComponent },
  { path: 'customer-dashboard', component: CustomerDashboardComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'change-password', component: ChangePasswordComponent },
  { path: 'account-closure-request', component: AccountClosureRequestComponent },
  { path: 'track-service-requests', component: TrackServiceRequestsComponent },
  { path: 'view-billers', component: ViewBillersComponent },
  { path: 'browse-loan-products', component: BrowseLoanProductsComponent },
  { path: 'account-closure-approval', component: AccountClosureApprovalComponent },
  { path: 'view-service-requests', component: ViewServiceRequestsComponent },
  { path: 'add-biller', component: AddBillerComponent },
  { path: 'add-loan-product', component: AddLoanProductComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

