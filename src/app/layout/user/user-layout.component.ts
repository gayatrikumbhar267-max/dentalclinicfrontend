import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.component.html',
  styleUrls: ['./user-layout.component.css']
})
export class UserLayoutComponent {
  userEmail = localStorage.getItem('loggedUser') || 'patient@gmail.com';

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('loggedUser');
    this.router.navigate(['/guest/home']);
  }
}
