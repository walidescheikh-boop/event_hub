import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { FiltreEvenements } from '../../pipes/filtre-evenements-pipe';
import { TriEvenements } from '../../pipes/tri-evenements-pipe';
@Component({
  selector: 'app-liste-evenements',
  imports: [CarteEvenement, FormsModule, FiltreEvenements,TriEvenements],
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
recherche = '';
categorie = 'toutes';
tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc';
}