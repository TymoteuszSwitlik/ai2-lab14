import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from './person.model';

@Injectable({
  providedIn: 'root',
})
export class PersonService {

  private readonly apiUrl = 'http://localhost:8080/api/persons';

  constructor(private http: HttpClient) {}

  /** GET /api/persons */
  getAll(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }

  /** GET /api/persons/{id} */
  getById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }

  /** POST /api/persons */
  add(person: Person): Observable<Person> {
    return this.http.post<Person>(this.apiUrl, person);
  }

  /** DELETE /api/persons/{id} */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  update(id: number, person: Person) {
    return this.http.put<Person>(`${this.apiUrl}/${id}`, person);
  }

}
