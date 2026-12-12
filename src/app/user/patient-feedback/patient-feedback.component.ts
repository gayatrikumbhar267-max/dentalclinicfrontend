import { Component } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-patient-feedback',
  templateUrl: './patient-feedback.component.html',
  styleUrls: ['./patient-feedback.component.css']
})
export class PatientFeedbackComponent {
  feedback = {
    patientName: '',
    patientEmail: localStorage.getItem('loggedUser') || '',
    rating: 5,
    message: ''
  };
  success = false;

  constructor(private dentalService: DentalService) {}

  submitFeedback() {
    if (!this.feedback.patientName || !this.feedback.message) return;
    this.dentalService.addFeedback(this.feedback).subscribe(() => {
      this.success = true;
      this.feedback.message = '';
    });
  }
}
