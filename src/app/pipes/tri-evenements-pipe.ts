import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modele/evenement';

@Pipe({
  name: 'triEvenements'
})
export class TriEvenements implements PipeTransform {

  transform(
    evenements: Evenement[],
    tri: 'dateAsc' | 'dateDesc' | 'places' = 'dateAsc'
  ): Evenement[] {

    const copie = [...evenements];

    if (tri === 'dateAsc') {
      return copie.sort((a, b) =>
        a.date.getTime() - b.date.getTime()
      );
    }

    if (tri === 'dateDesc') {
      return copie.sort((a, b) =>
        b.date.getTime() - a.date.getTime()
      );
    }

    return copie.sort((a, b) =>
      (b.capacite - b.placesReservees) -
      (a.capacite - a.placesReservees)
    );

  }
}