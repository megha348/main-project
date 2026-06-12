import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'https://fooapi.com/api/movies';

  constructor(private http: HttpClient) {}

  getMovies(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getMovieById(id: string): Observable<any> {

    return this.http.get<any>(this.apiUrl).pipe(
      map((res: any) => {

        const movies = res?.data || [];

        return movies.find(
          (movie: any) =>
            String(movie.id) === String(id)
        );
      })
    );
  }
}