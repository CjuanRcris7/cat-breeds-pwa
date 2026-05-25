import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Breed } from '../models/breed.interface';

@Injectable({ providedIn: 'root' })
export class BreedsService {
  private apiUrl = 'https://api.thecatapi.com/v1/breeds';

  constructor(private http: HttpClient) {}

  getBreeds(): Observable<Breed[]> {
    return this.http.get<Breed[]>(this.apiUrl);
  }

  getBreedById(id: string): Observable<Breed> {
    return this.http.get<Breed>(`${this.apiUrl}/${id}`);
  }

  getImageUrl(imageId: string): string {
    return `https://cdn2.thecatapi.com/images/${imageId}.jpg`;
  }
}
