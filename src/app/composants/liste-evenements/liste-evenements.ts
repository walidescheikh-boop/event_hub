import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste-evenements',
  imports: [DatePipe],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css'
})
export class ListeEvenements {

  serviceEvenements = inject(Evenements);

}