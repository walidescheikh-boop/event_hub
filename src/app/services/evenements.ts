import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modele/evenement';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {

  private _liste = signal<Evenement[]>(EVENEMENTS);

  readonly liste = this._liste.asReadonly();

  lister(): Evenement[] {
    return this.liste();
  }

  trouver(id: number): Evenement | undefined {
    return this.liste().find(e => e.id === id);
  }
  modifierPlacesReservees(
  id: number,
  variation: number
): boolean {

  const evenement = this.trouver(id);

  if (!evenement) {
    return false;
  }

  const nouveauTotal = evenement.placesReservees + variation;

  if (nouveauTotal < 0 || nouveauTotal > evenement.capacite) {
    return false;
  }

  this._liste.update(liste =>
    liste.map(e =>
      e.id === id
        ? { ...e, placesReservees: nouveauTotal }
        : e
    )
  );

  return true;
}

}