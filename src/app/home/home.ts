import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { ApiService } from '../api-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Carousel, CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})


export class Home implements OnInit {


  constructor(
    private sanitizer: DomSanitizer,
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}



  allMovies:any[] = [];

  carouselSlides:any[] = [];

  trendingMovies:any[] = [];

  topRatedMovies:any[] = [];

  latestMovies:any[] = [];


  genres = [
    'All',
    'Action',
    'Comedy',
    'Drama',
    'Horror',
    'Sci-Fi'
  ];


  activeGenre = 'All';


  selectedTrailer:any = null;



  ngOnInit():void{

    this.loadMovies();

  }




  loadMovies():void{


    this.api.getMovies()
    .subscribe({

      next:(res:any)=>{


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




        this.allMovies = movies.map((m:any)=>({


          id:
          m.id ||
          m.imdbID,


          imdbID:
          m.imdbID,


          title:
          m.title ||
          m.Title,


          poster:
          m.poster ||
          m.Poster,


          rating:
          m.rating ||
          m.imdbRating ||
          "N/A",


          year:
          m.year ||
          m.Year,


          genre:
          m.genre ||
          m.Genre ||
          "",


          teaser:
          m.teaser ||
          "",


          teaserWatch:
          m.teaserWatch ||
          "",


          plot:
          m.plot ||
          m.Plot ||
          ""

        }));



        this.updateMovieLists();


        this.cdr.detectChanges();


      },


      error:(err)=>{

        console.error(
          "API ERROR",
          err
        );

      }


    });


  }






  updateMovieLists():void{


    let items = this.allMovies;



    if(this.activeGenre !== 'All'){


      items = items.filter((m:any)=>

        (m.genre || '')
        .toLowerCase()
        .includes(
          this.activeGenre.toLowerCase()
        )

      );


    }





    this.carouselSlides =
    items.slice(0,3);



    this.trendingMovies =
    items.slice(0,8);



    this.topRatedMovies =

    [...items]

    .sort((a,b)=>

      Number(b.rating || 0)

      -

      Number(a.rating || 0)

    )

    .slice(0,6);





    this.latestMovies =

    [...items]

    .sort((a,b)=>

      Number(b.year || 0)

      -

      Number(a.year || 0)

    )

    .slice(0,6);



  }







  filterByGenre(
    genre:string
  ):void{


    this.activeGenre = genre;


    this.updateMovieLists();


  }








  viewDetails(movie:any):void{


    const id =
    movie?.id ||
    movie?.imdbID;



    if(id){


      this.router.navigate([

        '/movies',

        id

      ]);


    }


  }








  openTrailer(movie:any):void{


    if(!movie?.title){

      return;

    }




    let embedUrl = '';



    const watch =

    movie.teaserWatch ||

    movie.teaser ||

    '';






    // Existing youtube link

    if(
      watch.includes('watch?v=')
    ){


      const videoId =

      watch
      .split('watch?v=')[1]
      ?.split('&')[0];



      embedUrl =

      `https://www.youtube.com/embed/${videoId}?autoplay=1`;



    }




    // Existing embed link

    else if(

      watch.includes('embed')

    ){



      embedUrl =

      watch.includes('?')

      ?

      watch + '&autoplay=1'

      :

      watch + '?autoplay=1';



    }




    // If no trailer from API

    else{


      window.open(

        `https://www.youtube.com/results?search_query=${encodeURIComponent(

          movie.title + " official trailer"

        )}`,

        '_blank'

      );


      return;


    }







    this.selectedTrailer =

    this.sanitizer

    .bypassSecurityTrustResourceUrl(

      embedUrl

    );


  }








  closeTrailer():void{


    this.selectedTrailer = null;


  }








  onImgError(

    event:any,

    title:string

  ):void{


    event.target.src =


    'https://placehold.co/300x450?text=' +

    encodeURIComponent(

      title || 'No Poster'

    );


  }


}