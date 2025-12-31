import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../personService/person-service';
import { Person } from '../personService/person.model';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson implements OnInit {

  person: Person = { address: {} };
  editId?: number;
  saving = false;
  error = false;

  constructor(
    private service: PersonService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = Number(id);
      this.service.getById(this.editId).subscribe(p => {
        this.person = p;
      });
    }
  }

  save(): void {
    this.saving = true;

    const req = this.editId
      ? this.service.update(this.editId, this.person)
      : this.service.add(this.person);

    req.subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.error = true;
        this.saving = false;
      }
    });
  }
}
