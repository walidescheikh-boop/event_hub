import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function placesDisponibles(
  placesRestantes: number
): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {

    if (control.value === null || control.value === '') {
      return null;
    }

    const nbPlaces = Number(control.value);

    if (nbPlaces > placesRestantes) {
      return {
        placesDisponibles: {
          restantes: placesRestantes
        }
      };
    }

    return null;
  };

}