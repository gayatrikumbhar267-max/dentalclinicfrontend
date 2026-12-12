import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-appointment',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-appointment.component.html',
  styleUrls: ['./my-appointment.component.css']
})
export class MyAppointmentComponent implements OnInit {
  userEmail: string = '';
  myList: any[] = [];

  ngOnInit() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const u = JSON.parse(userStr);
        this.userEmail = u.email || u.userEmail || '';
      } catch {}
    }
    if (!this.userEmail) {
      this.userEmail = localStorage.getItem('email') || localStorage.getItem('userEmail') || 'test@gmail.com';
    }

    const data = localStorage.getItem('appointments');
    if (data) {
      this.myList = JSON.parse(data);
    } else {
      // Demo sathi 3 sample card - tula disave mhanun
      this.myList = [
        { patientName: 'Rahul Patil', date: '2026-12-03', appointmentTime: '10:30 AM', treatment: 'General Checkup', status: 'Confirmed' },
        { patientName: 'Priya Sharma', date: '2026-12-05', appointmentTime: '02:00 PM', treatment: 'Root Canal', status: 'Confirmed' },
        { patientName: 'Amit Kumar', date: '2026-12-07', appointmentTime: '11:00 AM', treatment: 'Cleaning', status: 'Confirmed' }
      ];
    }
  }

  getInitials(item: any): string {
    const name = item.patientName || item.name || 'RP';
    const parts = name.split(' ');
    let initials = parts[0][0] || 'R';
    if (parts.length > 1) {
      initials += parts[1][0];
    }
    return initials.toUpperCase();
  }

  cancelAppointment(index: number) {
    this.myList.splice(index, 1);
    localStorage.setItem('appointments', JSON.stringify(this.myList));
    alert('Appointment Cancelled');
  }
}