import { Component } from '@angular/core';
import { ListeEvenements } from './composants/liste-evenements/liste-evenements';

@Component({
  selector: 'app-root',
  imports: [ListeEvenements],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
