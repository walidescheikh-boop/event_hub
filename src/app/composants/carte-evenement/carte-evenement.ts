import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe,UpperCasePipe } from '@angular/common';
import { Evenement } from '../../modele/evenement';
import { EtatPlaces } from '../../pipes/etat-places-pipe';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, UpperCasePipe ,EtatPlaces,RouterLink],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {

  @Input() evenement: Evenement | null = null;
  @Output() favoriAjoute = new EventEmitter<number>();
  ajouterAuxFavoris() {
  if (this.evenement) {
    this.favoriAjoute.emit(this.evenement.id);
  }
}
estTermine(): boolean {

  if (!this.evenement) {
    return false;
  }

  return this.evenement.date.getTime() < new Date().getTime();

}

}
