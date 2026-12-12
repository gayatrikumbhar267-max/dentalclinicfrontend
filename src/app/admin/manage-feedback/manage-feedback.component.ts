import { Component, OnInit } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-manage-feedback',
  templateUrl: './manage-feedback.component.html',
  styleUrls: ['./manage-feedback.component.css']
})
export class ManageFeedbackComponent implements OnInit {
  feedbacks: any[] = [];

  constructor(private dentalService: DentalService) {}

  ngOnInit() {
    this.dentalService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
