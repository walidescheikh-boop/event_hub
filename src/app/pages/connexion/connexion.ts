import { Component, Input, inject } from '@angular/core';

import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router, RouterLink } from '@angular/router';
import { Session } from '../../services/session';
@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  private router = inject(Router);

  session = inject(Session);
  @Input() retour = '';
  messageErreur = '';

  form = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    motDePasse: new FormControl('', [
      Validators.required
    ])
  });
  get email() {
  return this.form.controls.email;
}

get motDePasse() {
  return this.form.controls.motDePasse;
}
seConnecter() {

  this.messageErreur = '';

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const { email, motDePasse } = this.form.getRawValue();

  if (
    email === 'etudiant@iset.tn' &&
    motDePasse === 'etudiant123'
  ) {

    this.session.connecter({
      email: 'etudiant@iset.tn',
      nom: 'Étudiant Démo',
      role: 'etudiant'
    });

  } else if (
    email === 'club@iset.tn' &&
    motDePasse === 'club123'
  ) {

    this.session.connecter({
      email: 'club@iset.tn',
      nom: 'Club Démo',
      role: 'organisateur'
    });

  } else {

    this.messageErreur =
      'Adresse e-mail ou mot de passe incorrect.';

    return;
  }

  this.router.navigateByUrl(this.retour || '/evenements');

}

}
