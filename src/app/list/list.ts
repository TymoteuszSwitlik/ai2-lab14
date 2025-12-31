import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PersonService } from '../personService/person-service';
import { Person } from '../personService/person.model';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [
    RouterModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {

  persons: Person[] = [];
  loading = true;
  error = false;

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.loading = true;
    this.error = false;

    this.personService.getAll().subscribe({
      next: data => {
        this.persons = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  delete(id?: number): void {
    if (!id) return;

    this.personService.delete(id).subscribe({
      next: () => this.loadPersons(),
      error: err => console.error('Błąd usuwania', err)
    });
  }
}
