import { Component, OnInit } from '@angular/core';
import { MovieService } from '../services/movie'; // import our movie service

@Component({
  standalone: false, // forces NgModule mode
  selector: 'app-home', // the HTML tag that represents this component
  templateUrl: 'home.page.html', // the HTML template for this page
  styleUrls: ['home.page.scss'], // the styles for this page
})
export class HomePage implements OnInit {

  movies: any[] = []; // empty array to store the list of movies returned from the API

  constructor(private movieService: MovieService) {} // inject the MovieService

  ngOnInit() {
    // ngOnInit runs automatically when the page loads
    // searchMovies with 'war' finds all movies with war in the title
    this.movieService.searchMovies('war').subscribe((data: any) => {
      // data.Search is the array of movies returned by the OMDb API
      this.movies = data.Search;
    });
  }
}