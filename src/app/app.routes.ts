import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Movies } from './movies/movies';
import { Trending } from './trending/trending';
import { Watchlist } from './watchlist/watchlist';
import { MovieDetailComponent } from './movie-detail/movie-detail';
import { Login } from './auth/login';
import { Signup } from './auth/signup';

export const routes: Routes = [
  { path: '', component: Home },

  // Movies List
  { path: 'movies', component: Movies },

  // Movie Details
  { path: 'movies/:id', component: MovieDetailComponent },

  // Authentication
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },

  // Other Pages
  { path: 'items', component: Trending },
  { path: 'contact', component: Watchlist },

  // Fallback Route
  { path: '**', redirectTo: '' }
];