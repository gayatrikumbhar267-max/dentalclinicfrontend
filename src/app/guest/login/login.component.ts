import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) {}

  onLogin() {
    const enteredEmail = this.email.trim().toLowerCase();
    if (!enteredEmail) {
      alert('Please enter your email or name');
      return;
    }

    if (enteredEmail === 'admin@123') {
      localStorage.setItem('loggedUser', 'admin@123');
      this.router.navigate(['/admin/dashboard']);
    } else {
      localStorage.setItem('loggedUser', this.email.trim());
      this.router.navigate(['/user/my-appointment']);
    }
  }
}
