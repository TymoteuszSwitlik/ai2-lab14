import { Routes } from '@angular/router';
import { List } from './list/list';
import { Details } from './details/details';
import { AddPerson } from './add-person/add-person';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: List,
    pathMatch: 'full'
  },
  {
    path: 'details/:id',
    component: Details
  },
  {
    path: 'add',
    component: AddPerson
  },
  {
    path: 'edit/:id',
    component: AddPerson
  },
  {
    path: '**',
    component: NotFound
  },


];
