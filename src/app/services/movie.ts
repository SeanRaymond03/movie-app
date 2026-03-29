import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // makes this service available throughout the entire app
})
export class MovieService {

  private apiKey = '505c3928'; // OMDb API key for authentication
  private apiUrl = 'https://www.omdbapi.com/'; // base URL for the OMDb API

  constructor(private http: HttpClient) {} // inject HttpClient so we can make HTTP requests

  // method that takes a title string and returns an Observable with the API response
  searchMovies(title: string): Observable<any> {
    // makes a GET request to OMDb with our API key and the search term
    return this.http.get(`${this.apiUrl}?apikey=${this.apiKey}&s=${title}`);
  }
}