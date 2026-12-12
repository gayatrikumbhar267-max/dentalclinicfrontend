import { Component } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactusComponent {
  enquiry = { name: '', email: '', phone: '', subject: '', message: '' };
  submitted = false;

  constructor(private dentalService: DentalService) {}

  submitEnquiry() {
    if (!this.enquiry.name || !this.enquiry.email) return;
    this.dentalService.addEnquiry(this.enquiry).subscribe(() => {
      this.submitted = true;
      this.enquiry = { name: '', email: '', phone: '', subject: '', message: '' };
    });
  }
}
