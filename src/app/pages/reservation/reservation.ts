import {
  Component,
  Input,
  OnInit,
  OnChanges,
  inject
} from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { RouterLink } from '@angular/router';

import { Evenement } from '../../modele/evenement';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation implements OnInit, OnChanges {

  private evenements = inject(Evenements);
  private reservations = inject(Reservations);
  private session = inject(Session);

  @Input() id = '';

  messageErreur = '';
  confirmation = '';

  form = new FormGroup({
    nom: new FormControl('', [
      Validators.required,
      nomComplet
    ]),

    telephone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{8}$/)
    ]),

    nbPlaces: new FormControl<number | null>(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(4),
      Validators.pattern(/^[1-4]$/)
    ]),

    reglement: new FormControl(false, [
      Validators.requiredTrue
    ])
  });

  get evenement(): Evenement | undefined {
    return this.evenements.trouver(Number(this.id));
  }

  get placesRestantes(): number {
    const evenement = this.evenement;

    if (!evenement) {
      return 0;
    }

    return evenement.capacite - evenement.placesReservees;
  }

  get nom() {
    return this.form.controls.nom;
  }

  get telephone() {
    return this.form.controls.telephone;
  }

  get nbPlaces() {
    return this.form.controls.nbPlaces;
  }

  get reglement() {
    return this.form.controls.reglement;
  }

  estTermine(): boolean {
    const evenement = this.evenement;

    if (!evenement) {
      return false;
    }

    return evenement.date.getTime() <= Date.now();
  }

  dejaReserve(): boolean {
    const evenement = this.evenement;
    const email = this.session.utilisateur()?.email;

    if (!evenement || !email) {
      return false;
    }

    return this.reservations
      .pourUtilisateur(email)
      .some(r => r.evenementId === evenement.id);
  }

  ngOnInit() {
    this.form.patchValue({
      nom: this.session.utilisateur()?.nom ?? ''
    });
  }

  ngOnChanges() {
    this.messageErreur = '';
    this.confirmation = '';
    this.actualiserValidateurPlaces();
  }

  private actualiserValidateurPlaces() {
    const evenement = this.evenement;

    if (!evenement) {
      return;
    }

    this.nbPlaces.setValidators([
      Validators.required,
      Validators.min(1),
      Validators.max(4),
      Validators.pattern(/^[1-4]$/),
      placesDisponibles(this.placesRestantes)
    ]);

    this.nbPlaces.updateValueAndValidity();
  }

  reserver() {
    this.messageErreur = '';

    const evenement = this.evenement;
    const utilisateur = this.session.utilisateur();

    if (!evenement || !utilisateur) {
      this.messageErreur =
        'Événement ou utilisateur introuvable.';
      return;
    }

    if (this.estTermine()) {
      this.messageErreur = 'Cet événement est terminé.';
      return;
    }

    if (this.placesRestantes <= 0) {
      this.messageErreur = 'Cet événement est complet.';
      return;
    }

    if (this.dejaReserve()) {
      this.messageErreur =
        'Vous avez déjà réservé cet événement.';
      return;
    }

    this.actualiserValidateurPlaces();
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    const valeurs = this.form.getRawValue();
    const quantite = valeurs.nbPlaces;

    if (
      quantite === null ||
      !Number.isInteger(quantite) ||
      quantite < 1 ||
      quantite > 4 ||
      quantite > this.placesRestantes
    ) {
      this.messageErreur =
        'Quantité invalide ou places insuffisantes.';
      return;
    }

    const modificationReussie =
      this.evenements.modifierPlacesReservees(
        evenement.id,
        quantite
      );

    if (!modificationReussie) {
      this.messageErreur =
        'Impossible de réserver les places demandées.';
      return;
    }

    const nouvelId =
      Math.max(
        0,
        ...this.reservations.liste().map(r => r.id)
      ) + 1;

    this.reservations.ajouter({
      id: nouvelId,
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces: quantite,
      telephone: valeurs.telephone ?? '',
      dateReservation: new Date()
    });

    this.confirmation =
      `Votre réservation de ${quantite} place(s) ` +
      `pour « ${evenement.titre} » a été enregistrée.`;
  }

}