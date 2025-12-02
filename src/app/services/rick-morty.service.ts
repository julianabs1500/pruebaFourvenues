import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../enviroments/environment';
import { Observable } from 'rxjs';
import { Character } from '../core/models/character';

@Injectable({ providedIn: 'root' })
export class RickMortyService {

  private http = inject(HttpClient);
  private api = environment.api;

  getRandomCharacters(count: number = 20): Observable<Character[]> {
    const ids = Array.from({ length: count }, () =>
      Math.floor(Math.random() * 826) + 1
    );

    return this.http.get<Character[]>(`${this.api}/${ids.join(',')}`);
  }
}
