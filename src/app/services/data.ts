import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, shareReplay, throwError } from 'rxjs';


export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private url = 'https://jsonplaceholder.typicode.com/posts';


  public posts$: Observable<Post[]>;

  constructor(private http: HttpClient) {
    this.posts$ = this.http.get<Post[]>(this.url).pipe(
      shareReplay(1),
      catchError((err) => {
        console.error('Fetch error:', err);
        return throwError(() => new Error('Failed to load posts'));
      })
    );
  }
}
