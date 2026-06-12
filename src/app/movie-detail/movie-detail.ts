import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})


export class MovieDetailComponent implements OnInit {


  movie: any = null;


  constructor(

    private route: ActivatedRoute,

    private apiService: ApiService,

    private location: Location,

    private cdr: ChangeDetectorRef

  ) {}





  ngOnInit(): void {


    const id =
      this.route.snapshot.paramMap.get('id');



    console.log(
      "Movie ID:",
      id
    );



    if(!id){

      console.error(
        "Movie id missing"
      );

      return;

    }






    this.apiService.getMovies()
    .subscribe({



      next:(res:any)=>{



        console.log(
          "API RESPONSE:",
          res
        );



        let movies:any[] = [];



        if(Array.isArray(res)){

          movies = res;

        }

        else if(res?.data){

          movies = res.data;

        }

        else if(res?.movies){

          movies = res.movies;

        }

        else if(res?.results){

          movies = res.results;

        }

        else if(res?.Search){

          movies = res.Search;

        }







        const selectedMovie = movies.find((m:any)=>

          String(m.id || m.imdbID)

          ===

          String(id)

        );







        console.log(
          "SELECTED MOVIE:",
          selectedMovie
        );






        if(!selectedMovie){

          console.error(
            "Movie not found"
          );

          return;

        }







        this.movie = {


          ...selectedMovie,


          title:
          selectedMovie.title ||
          selectedMovie.Title,


          poster:
          selectedMovie.poster ||
          selectedMovie.Poster,


          plot:
          selectedMovie.plot ||
          selectedMovie.Plot


        };





        this.cdr.detectChanges();



      },



      error:(err)=>{


        console.error(
          "API ERROR:",
          err
        );


      }



    });


  }









  // Open real YouTube trailer search

  openTrailer(movie:any):void{


    if(!movie?.title){

      return;

    }



    const searchText =

    movie.title + " official trailer";



    const youtubeUrl =

    "https://www.youtube.com/results?search_query="

    +

    encodeURIComponent(searchText);





    window.open(

      youtubeUrl,

      '_blank'

    );



  }









  addToWatchlist(movie:any):void{


    if(!movie) return;



    const key = 'watchlist';



    const raw =

    localStorage.getItem(key);



    const list =

    raw ? JSON.parse(raw) : [];







    const exists = list.find((m:any)=>

      String(m.imdbId || m.id)

      ===

      String(movie.imdbId || movie.id)

    );






    if(exists){


      alert(
        "Already in watchlist"
      );


      return;

    }







    list.push(movie);



    localStorage.setItem(

      key,

      JSON.stringify(list)

    );





    alert(
      "Added to watchlist"
    );



  }









  goBack():void{


    this.location.back();


  }









  onImgError(event:any):void{


    event.target.onerror = null;



    event.target.src =


    'https://placehold.co/500x750?text=No+Image';



  }



}