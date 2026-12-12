import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  cards = [
    { title: 'Total Appointments', value: 0, color: '#007bff' },
    { title: 'Active Dentists', value: 0, color: '#17a2b8' },
    { title: 'Completed Payments', value: 0, color: '#28a745' },
    { title: 'Patient Enquiries', value: 0, color: '#dc3545' },
  ];
  bookAppointments: any[] = [];

  constructor(private dentalService: DentalService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.dentalService.getAppointments().subscribe(data => {
      this.bookAppointments = data;
      this.cards[0].value = data.length;
    });
    this.dentalService.getDentists().subscribe(d => this.cards[1].value = d.length);
    this.dentalService.getPayments().subscribe(p => this.cards[2].value = p.length);
    this.dentalService.getEnquiries().subscribe(e => this.cards[3].value = e.length);
  }

  deleteRow(id: string) {
    if (confirm('Delete karaycha ka?')) {
      let list = JSON.parse(localStorage.getItem('appointments') || '[]');
      let filtered = list.filter((item: any) => item._id !== id);
      localStorage.setItem('appointments', JSON.stringify(filtered));
      this.loadData();
    }
  }
}