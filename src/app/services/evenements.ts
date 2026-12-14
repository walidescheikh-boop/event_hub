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

}