import { Component, OnInit } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-manage-enquiries',
  templateUrl: './manage-enquiries.component.html',
  styleUrls: ['./manage-enquiries.component.css']
})
export class ManageEnquiriesComponent implements OnInit {
  enquiries: any[] = [];

  constructor(private dentalService: DentalService) {}

  ngOnInit() {
    this.dentalService.getEnquiries().subscribe(data => this.enquiries = data);
  }
}
