import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = { name: '', email: '', phone: '', password: '' };

  constructor(private router: Router) {}

  onRegister() {
    if (!this.user.name || !this.user.email) return;
    alert('Registration Successful! Please login.');
    this.router.navigate(['/guest/login']);
  }
}
