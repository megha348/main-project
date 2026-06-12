import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./auth.css'],
})
export class Signup {
  username = '';
  password = '';
  email = '';
  constructor(private router: Router) {}

  onSubmit() {
    if (this.username && this.password && this.email) {
      // mock sign-up: save to localStorage
      localStorage.setItem('mock_user', this.username);
      window.alert('Account created for ' + this.username);
      this.router.navigate(['/']);
    } else {
      window.alert('Please fill all fields');
    }
  }
}
