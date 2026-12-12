import { Component } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-patient-payment',
  templateUrl: './patient-payment.component.html',
  styleUrls: ['./patient-payment.component.css']
})
export class PatientPaymentComponent {
  payment = {
    patientName: '',
    patientEmail: localStorage.getItem('loggedUser') || '',
    amount: 1000,
    paymentMethod: 'UPI',
    transactionId: 'UPI' + Math.floor(100000 + Math.random() * 900000)
  };
  paid = false;

  constructor(private dentalService: DentalService) {}

  makePayment() {
    if (!this.payment.patientName || !this.payment.amount) return;
    this.dentalService.addPayment(this.payment).subscribe(() => {
      this.paid = true;
    });
  }
}
