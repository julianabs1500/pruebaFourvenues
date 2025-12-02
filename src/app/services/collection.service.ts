import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, shareReplay } from 'rxjs';
import { Item, RawAsset } from '../core/models/item';

@Injectable({ providedIn: 'root' })
export class CollectionService {
  private http = inject(HttpClient);

  private all$ = forkJoin({
    movies: this.http.get<any[]>('assets/movies.json'),
    games: this.http.get<any[]>('assets/videogames.json')
  }).pipe(
    map(({ movies, games }) => {
      const toItem = (r: RawAsset, t: Item['type']) => ({
        id: `${t[0]}_${r._id}`,
        sourceId: r._id,
        name: r.name,
        image: r.url,
        categories: r.category || [],
        type: t
      } as Item);

      const movieItems = movies.map(m => toItem(m, 'movie'));
      const gameItems = games.map(g => toItem(g, 'game'));

      return [...movieItems, ...gameItems];
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  getAll(): Observable<Item[]> {
    return this.all$;
  }
}
