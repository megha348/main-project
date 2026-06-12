import { Component, OnInit } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { ApiService } from '../api-service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [CommonModule, NgForOf, NgIf],
  templateUrl: './trending.html',
  styleUrls: ['./trending.css']
})
export class Trending implements OnInit {

  movies: any[] = [];
  filtered: any[] = [];

  selectedPeriod: 'day' | 'week' | 'month' = 'day';

  selectedMovie: any | null = null;
  teaserUrl: SafeResourceUrl | null = null;

  constructor(
    private api: ApiService,
    private sanitizer: DomSanitizer,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.api.getMovies().subscribe({
      next: (res: any) => {

        console.log('Trending Movies:', res);

        this.movies = Array.isArray(res)
          ? res
          : (res?.data || []);

        this.movies.sort(
          (a: any, b: any) =>
            (b.id || 0) - (a.id || 0)
        );

        this.setPeriod('day');
      },

      error: (err) => {
        console.error('Trending API Error:', err);

        this.movies = [];
        this.setPeriod('day');
      }
    });
  }

  setPeriod(period: 'day' | 'week' | 'month'): void {

    this.selectedPeriod = period;

    this.selectedMovie = null;
    this.teaserUrl = null;

    this.applyFilter();
  }

  applyFilter(): void {

    if (this.selectedPeriod === 'day') {

      this.filtered = this.movies.slice(0, 4);

    } else if (this.selectedPeriod === 'week') {

      this.filtered = this.movies.slice(0, 8);

    } else {

      this.filtered = [...this.movies];
    }
  }

  openTrailer(movie: any): void {

    if (!movie) return;

    const watch =
      movie.teaserWatch ||
      movie.teaser;

    if (watch) {

      window.open(
        watch,
        '_blank'
      );

    } else {

      const query =
        encodeURIComponent(
          `${movie.title} trailer`
        );

      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        '_blank'
      );
    }

    if (movie.teaser) {

      this.teaserUrl =
        this.sanitizer.bypassSecurityTrustResourceUrl(
          movie.teaser
        );

      this.selectedMovie = movie;

    } else {

      this.selectedMovie = movie;
      this.teaserUrl = null;
    }
  }

  viewDetails(movie: any): void {

    const id =
      movie?.id ||
      movie?.imdbID;

    if (id) {

      this.router.navigate(
        ['/movies', id]
      );
    }
  }

  onImgError(event: any): void {

    event.target.onerror = null;

    event.target.src =
      'https://placehold.co/500x750?text=No+Image';
  }
}