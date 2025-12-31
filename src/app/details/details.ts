import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PersonService } from '../personService/person-service';
import { Person } from '../personService/person.model';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [
    RouterModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  person?: Person;
  loading = true;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      this.personService.getById(id).subscribe({
        next: data => {
          this.person = data;
          this.loading = false;
        },
        error: err => {
          if (err.status === 404) {
            this.notFound = true;
          }
          this.loading = false;
        }
      });
    });
  }
}
