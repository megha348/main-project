import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrls: ['./carousel.css']
})
export class Carousel implements OnChanges {

  @Input() slides: any[] = [];

  constructor(private router: Router) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (
      changes['slides'] &&
      this.slides &&
      this.slides.length > 0
    ) {

      console.log('Carousel Slides:', this.slides);

      setTimeout(() => {

        const bootstrap = (window as any).bootstrap;

        const element =
          document.getElementById('heroCarousel');

        if (bootstrap && element) {

          const carousel =
            bootstrap.Carousel.getOrCreateInstance(
              element,
              {
                interval: 5000,
                ride: 'carousel',
                wrap: true
              }
            );

          carousel.cycle();
        }
      }, 300);
    }
  }

  openTrailer(item: any): void {

    if (!item) return;

    const watch =
      item.teaserWatch ||
      item.teaser;

    if (watch) {

      window.open(
        watch,
        '_blank'
      );

    } else {

      const query =
        encodeURIComponent(
          `${item.title} trailer`
        );

      window.open(
        `https://www.youtube.com/results?search_query=${query}`,
        '_blank'
      );
    }
  }

  viewDetails(item: any): void {

    if (!item) return;

    const id =
      item.id ||
      item.imdbID;

    if (id) {

      this.router.navigate(
        ['/movies', id]
      );
    }
  }

  onImgError(event: any): void {

    event.target.onerror = null;

    event.target.src =
      'https://placehold.co/1200x600?text=No+Image';
  }
}