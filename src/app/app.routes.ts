import { Routes } from '@angular/router';
import { ListeEvenements } from './composants/liste-evenements/liste-evenements';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },
  {
    path: 'evenements',
    component: ListeEvenements,
    title: 'Événements - EventHub'
  }
];