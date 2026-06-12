import { Component, OnInit } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [CommonModule, NgForOf, NgIf],
  templateUrl: './watchlist.html',
  styleUrls: ['./watchlist.css']
})
export class Watchlist implements OnInit {

  watchlist: any[] = [];

  selectedTrailer: SafeResourceUrl | null = null;

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router
  ) {}

  ngOnInit(): void {

    const data = localStorage.getItem('watchlist');

    this.watchlist = data
      ? JSON.parse(data)
      : [];

    console.log('Watchlist:', this.watchlist);
  }

  removeFromWatchlist(index: number): void {

    this.watchlist.splice(index, 1);

    localStorage.setItem(
      'watchlist',
      JSON.stringify(this.watchlist)
    );
  }

  openTrailer(movie: any): void {

    if (!movie) return;

    const watch =
      movie.teaserWatch ||
      movie.teaser;

    let embedUrl = '';

    if (watch && watch.includes('watch?v=')) {

      const videoId =
        watch.split('watch?v=')[1]?.split('&')[0];

      embedUrl =
        `https://www.youtube.com/embed/${videoId}`;

    } else if (watch) {

      embedUrl = watch;

    } else {

      const query =
        `${movie.title} trailer`;

      embedUrl =
        `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}`;
    }

    this.selectedTrailer =
      this.sanitizer.bypassSecurityTrustResourceUrl(
        embedUrl
      );
  }

  closeTrailer(): void {

    this.selectedTrailer = null;
  }

  browseMovies(): void {

    this.router.navigate(['/movies']);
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