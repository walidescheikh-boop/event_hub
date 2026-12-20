import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modele/evenement';

@Pipe({
  name: 'filtreEvenements'
})
export class FiltreEvenements implements PipeTransform {

  transform(
  evenements: Evenement[],
  recherche: string,
  categorie: string
): Evenement[] {

    

    const q = recherche.toLowerCase();

    

return evenements.filter(e =>
  (
    e.titre.toLowerCase().includes(q) ||
    e.club.toLowerCase().includes(q)
  )
  &&
  (
    categorie === 'toutes' ||
    e.categorie === categorie
  )
);

  }
}