import { Routes } from '@angular/router';
import { ListeEvenements } from './composants/liste-evenements/liste-evenements';
import { authGuard } from './guards/auth-guard';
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
  },
  {
  path: 'evenements/:id/reserver',
  loadComponent: () =>
    import('./pages/reservation/reservation')
      .then(m => m.Reservation),
  canActivate: [authGuard],
  title: 'Réservation - EventHub'
},
    {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail/detail').then(m => m.Detail),
    title: 'Détail - EventHub'
    
  },
  {
  path: 'connexion',
  loadComponent: () =>
    import('./pages/connexion/connexion').then(m => m.Connexion),
  title: 'Connexion - EventHub'
}
];