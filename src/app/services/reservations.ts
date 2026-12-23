import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modele/reservation';

@Injectable({
  providedIn: 'root'
})
export class Reservations {

  private _liste = signal<Reservation[]>([]);

  readonly liste = this._liste.asReadonly();

  ajouter(reservation: Reservation) {
  this._liste.update(l => [...l, reservation]);
}
annuler(id: number) {
  this._liste.update(l =>
    l.filter(r => r.id !== id)
  );
}
pourUtilisateur(email: string): Reservation[] {
  return this.liste().filter(r => r.email === email);
}
}