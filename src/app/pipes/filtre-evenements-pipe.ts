import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modele/evenement';

@Pipe({
  name: 'filtreEvenements'
})
export class FiltreEvenements implements PipeTransform {

  transform(evenements: Evenement[], recherche: string): Evenement[] {

    if (!recherche) {
      return evenements;
    }

    const q = recherche.toLowerCase();

    return evenements.filter(e =>
      e.titre.toLowerCase().includes(q) ||
      e.club.toLowerCase().includes(q)
    );

  }
}