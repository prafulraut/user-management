import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {  Observable } from 'rxjs';
import { of, map, catchError } from 'rxjs';
import { User, UserStatus } from './user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
   private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) { }

  fetchUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      map(users => users.map(u => ({ ...u, status: this.randomStatus() as UserStatus }))),
      catchError(err => {
        console.error('Error fetching users', err);
        throw err;
      })
    );
  }

   randomStatus(): UserStatus {
    return Math.random() > 0.5 ? 'Active' : 'In-Active';
  }

}
