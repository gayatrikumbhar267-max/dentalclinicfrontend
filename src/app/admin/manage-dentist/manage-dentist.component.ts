import { Component, OnInit } from '@angular/core';
import { DentalService } from '../../services/dental.service';

@Component({
  selector: 'app-manage-dentist',
  templateUrl: './manage-dentist.component.html',
  styleUrls: ['./manage-dentist.component.css']
})
export class ManageDentistComponent implements OnInit {
  dentists: any[] = [];
  newDentist = { name: '', specialization: '', experience: '', phone: '', availability: 'Mon-Sat, 10 AM - 6 PM' };

  constructor(private dentalService: DentalService) {}

  ngOnInit() {
    this.loadDentists();
  }

  loadDentists() {
    this.dentalService.getDentists().subscribe(data => this.dentists = data);
  }

  addDentist() {
    if (!this.newDentist.name || !this.newDentist.specialization) return;
    this.dentalService.addDentist(this.newDentist).subscribe(() => {
      this.newDentist = { name: '', specialization: '', experience: '', phone: '', availability: 'Mon-Sat, 10 AM - 6 PM' };
      this.loadDentists();
    });
  }

  removeDentist(id: string) {
    this.dentalService.deleteDentist(id).subscribe(() => this.loadDentists());
  }
}
