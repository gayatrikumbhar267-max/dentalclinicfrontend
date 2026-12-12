import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { GuestLayoutComponent } from './layout/guest/guest-layout.component';
import { UserLayoutComponent } from './layout/user/user-layout.component';
import { AdminLayoutComponent } from './layout/admin/admin-layout.component';

import { HomeComponent } from './guest/home/home.component';
import { AboutUsComponent } from './guest/about-us/about-us.component';
import { ServiceComponent } from './guest/service/service.component';
import { ContactusComponent } from './guest/contactus/contactus.component';
import { RegisterComponent } from './guest/register/register.component';
import { LoginComponent } from './guest/login/login.component';

import { MyAppointmentComponent } from './user/my-appointment/my-appointment.component';
import { PatientBookComponent } from './user/patient-book/patient-book.component';
import { PatientFeedbackComponent } from './user/patient-feedback/patient-feedback.component';
import { PatientPaymentComponent } from './user/patient-payment/patient-payment.component';

import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageDentistComponent } from './admin/manage-dentist/manage-dentist.component';
import { ManageFeedbackComponent } from './admin/manage-feedback/manage-feedback.component';
import { ManagePaymentComponent } from './admin/manage-payment/manage-payment.component';
import { ManageEnquiriesComponent } from './admin/manage-enquiries/manage-enquiries.component';

@NgModule({
  declarations: [
    AppComponent,
    GuestLayoutComponent,
    UserLayoutComponent,
    AdminLayoutComponent,
    HomeComponent,
    AboutUsComponent,
    ServiceComponent,
    ContactusComponent,
    RegisterComponent,
    LoginComponent,
    AppComponent,
    PatientBookComponent,
    PatientFeedbackComponent,
    PatientPaymentComponent,
    AppComponent,
    ManageDentistComponent,
    ManageFeedbackComponent,
    ManagePaymentComponent,
    ManageEnquiriesComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
