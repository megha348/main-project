import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  constructor(private router: Router) {}

  goLogin() {
    this.router.navigate(['/login']);
  }

  goSignup() {
    this.router.navigate(['/signup']);
  }

  searchQuery = '';

  onSearch() {
    const q = (this.searchQuery || '').trim();
    if (!q) return;
    // navigate to movies with query param
    this.router.navigate(['/movies'], { queryParams: { q } });
    this.searchQuery = '';
  }
}
