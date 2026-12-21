import { Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modele/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class Session {

  private _utilisateur = signal<Utilisateur | null>(null);

  readonly utilisateur = this._utilisateur.asReadonly();

  connecter(utilisateur: Utilisateur) {
    this._utilisateur.set(utilisateur);
  }

  deconnecter() {
    this._utilisateur.set(null);
  }

  connecte(): boolean {
    return this.utilisateur() !== null;
  }

  role(): 'etudiant' | 'organisateur' | null {
    const utilisateur = this.utilisateur();

    if (utilisateur) {
      return utilisateur.role;
    }

    return null;
  }

}