import { Component, OnInit } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-manage-payment',
  templateUrl: './manage-payment.component.html',
  styleUrls: ['./manage-payment.component.css']
})
export class ManagePaymentComponent implements OnInit {
  payments: any[] = [];

  constructor(private dentalService: DentalService) {}

  ngOnInit() {
    this.dentalService.getPayments().subscribe(data => this.payments = data);
  }
}
