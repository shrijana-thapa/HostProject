import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { LIBRARY_ENV, LibraryEnvironment } from 'event-management-library';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  constructor(
    private http: HttpClient,
    @Inject(LIBRARY_ENV) private env: LibraryEnvironment
  ) {}

  getEvents(): Observable<any> {
    return this.http.get(`${this.env.apiUrl}/events`);
  }
}
