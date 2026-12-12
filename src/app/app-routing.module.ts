import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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

const routes: Routes = [
  { path: '', redirectTo: 'guest/home', pathMatch: 'full' },
  {
    path: 'guest',
    component: GuestLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'service', component: ServiceComponent },
      { path: 'contactus', component: ContactusComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent }
    ]
  },
  {
    path: 'user',
    component: UserLayoutComponent,
    children: [
      { path: 'my-appointment', component: MyAppointmentComponent },
      { path: 'patient-book', component: PatientBookComponent },
      { path: 'patient-feedback', component: PatientFeedbackComponent },
      { path: 'patient-payment', component: PatientPaymentComponent }
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'manage-dentist', component: ManageDentistComponent },
      { path: 'manage-feedback', component: ManageFeedbackComponent },
      { path: 'manage-payment', component: ManagePaymentComponent },
      { path: 'manage-enquiries', component: ManageEnquiriesComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
