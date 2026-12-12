import { Component } from '@angular/core';

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent {
  services = [
    { name: 'Teeth Cleaning & Polishing', price: '₹800', desc: 'Complete ultrasonic scaling and stain removal.' },
    { name: 'Root Canal Treatment (RCT)', price: '₹3,500', desc: 'Single-sitting painless rotary endodontic therapy.' },
    { name: 'Teeth Whitening', price: '₹2,500', desc: 'Laser teeth whitening for up to 5 shades brighter smile.' },
    { name: 'Dental Braces & Aligners', price: '₹25,000', desc: 'Metal, ceramic, and invisible clear aligners.' },
    { name: 'Dental Implants', price: '₹18,000', desc: 'Permanent titanium tooth replacement with warranty.' },
    { name: 'Wisdom Tooth Extraction', price: '₹2,000', desc: 'Safe surgical extraction under local anesthesia.' }
  ];
}
