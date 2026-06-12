import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-moviecard',
  imports: [CommonModule],
  templateUrl: './moviecard.html',
  styleUrls: ['./moviecard.css']
})
export class Moviecard {

  @Input() item: any;

  constructor(private router: Router) {}

  openTrailer(item: any): void {

    const watch = item?.teaserWatch || item?.teaser;

    if (watch) {

      const watchUrl = watch.startsWith('http')
        ? watch
        : `https://www.youtube.com/results?search_query=${encodeURIComponent(item?.title || 'trailer')}`;

      window.open(watchUrl, '_blank');

    } else {

      const q = encodeURIComponent(item?.title || 'trailer');

      window.open(
        `https://www.youtube.com/results?search_query=${q}+trailer`,
        '_blank'
      );
    }
  }

  openDetails(item: any): void {

    if (!item) {
      console.error('Movie item is undefined');
      return;
    }

    console.log('Movie Object:', item);

    const id = item.id;

    console.log('Navigating with ID:', id);

    if (!id) {
      console.error('Movie ID not found', item);
      return;
    }

    this.router.navigate(['/movies', id]);
  }

  addToWatchlist(item: any): void {

    if (!item) return;

    const key = 'watchlist';

    const raw = localStorage.getItem(key);

    const list = raw
      ? JSON.parse(raw)
      : [];

    const exists = list.find(
      (m: any) =>
        String(m.imdbId || m.imdbID || m.id) ===
        String(item.imdbId || item.imdbID || item.id)
    );

    if (exists) {
      alert('Already in watchlist');
      return;
    }

    list.push(item);

    localStorage.setItem(
      key,
      JSON.stringify(list)
    );

    alert('Added to watchlist');
  }

  onImgError(event: any): void {

    event.target.onerror = null;

    event.target.src =
      'https://placehold.co/500x750?text=No+Image';
  }
}