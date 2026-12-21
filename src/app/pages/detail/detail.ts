import { Component, Input, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Evenement } from '../../modele/evenement';
import { Evenements } from '../../services/evenements';
import { EtatPlaces } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {

  @Input() id = '';

  private serviceEvenements = inject(Evenements);

  get evenement(): Evenement | undefined {
    return this.serviceEvenements.trouver(Number(this.id));
  }

}