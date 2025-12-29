import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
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

@NgModule({
  declarations: [
    AppComponent,
    CustomerRegisterComponent,
    CustomerLoginComponent,
    AdminLoginComponent,
    CustomerDashboardComponent,
    AdminDashboardComponent,
    ChangePasswordComponent,
    AccountClosureRequestComponent,
    TrackServiceRequestsComponent,
    ViewBillersComponent,
    BrowseLoanProductsComponent,
    AccountClosureApprovalComponent,
    ViewServiceRequestsComponent,
    AddBillerComponent,
    AddLoanProductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

