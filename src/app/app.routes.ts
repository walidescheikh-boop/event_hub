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