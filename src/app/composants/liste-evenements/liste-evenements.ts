import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../carte-evenement/carte-evenement';

@Component({
  selector: 'app-liste-evenements',
  imports: [CarteEvenement],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css'
})
export class ListeEvenements {

  serviceEvenements = inject(Evenements);
  favoris: number[] = [];
  ajouterFavori(id: number) {
  if (!this.favoris.some(f => f === id)) {
    this.favoris = [...this.favoris, id];
  }
}
}