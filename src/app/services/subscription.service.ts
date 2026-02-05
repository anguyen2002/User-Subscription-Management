import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Subscription } from '../models/subscription';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService {

  private api = 'http://localhost:3000/api/subscriptions';

  constructor(private http: HttpClient) {}

  getByUser(userId: number): Observable<Subscription[]> {
    return this.http.get<Subscription[]>(this.api).pipe(
      map(subs => subs.filter(s => s.userId === userId))
    );
  }
}
