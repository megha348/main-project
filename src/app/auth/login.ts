import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./auth.css'],
})
export class Login {
  username = '';
  password = '';
  constructor(private router: Router) {}

  onSubmit() {
    // Very simple mock behavior
    if (this.username && this.password) {
      localStorage.setItem('mock_user', this.username);
      window.alert('Logged in as ' + this.username);
      this.router.navigate(['/']);
    } else {
      window.alert('Please enter username and password');
    }
  }
}
