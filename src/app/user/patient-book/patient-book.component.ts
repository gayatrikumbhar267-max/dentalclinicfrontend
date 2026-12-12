import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-patient-book',
  templateUrl: './patient-book.component.html',
  styleUrls: ['./patient-book.component.css']
})
export class PatientBookComponent implements OnInit {
  dentists: any[] = [];
  booking = {
    patientName: '',
    patientEmail: localStorage.getItem('loggedUser') || '',
    service: 'Teeth Cleaning & Polishing',
    date: '',
    time: '10:30 AM'
  };

  constructor(private dentalService: DentalService, private router: Router) {}

  ngOnInit() {
    this.dentalService.getDentists().subscribe(data => {
      this.dentists = data;
     
    });
  }

  onBook() {
    if (!this.booking.patientName || !this.booking.date) return;
    this.dentalService.bookAppointment(this.booking).subscribe(() => {
      alert('Appointment Booked Successfully!');
      this.router.navigate(['/user/my-appointment']);
    });
  }
}
