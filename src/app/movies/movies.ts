import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Moviecard } from '../moviecard/moviecard';
import { ApiService } from '../api-service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [Moviecard, CommonModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css']
})
export class Movies implements OnInit {

  data: any[] = [];
  filteredData: any[] = [];

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.apiService.getMovies().subscribe({
      next: (res: any) => {

        console.log('Movies API Response:', res);

        this.data = Array.isArray(res)
          ? res
          : (res?.data || []);

        const q =
          this.route.snapshot.queryParamMap.get('q') || '';

        this.applyQuery(q);

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error('Movies API Error:', err);
      }
    });

    this.route.queryParams.subscribe(params => {
      this.applyQuery(params['q'] || '');
    });
  }

  trackById(index: number, item: any): string {
    return String(item?.id || item?.imdbID || index);
  }

  applyQuery(q: string): void {

    const query = (q || '').toLowerCase().trim();

    if (!query) {
      this.filteredData = [...this.data];
      return;
    }

    this.filteredData = this.data.filter(
      movie =>
        (movie?.title || '')
          .toLowerCase()
          .includes(query)
    );
  }
}