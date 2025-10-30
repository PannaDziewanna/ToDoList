import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noPastDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const inputDate = new Date(control.value);
    const today = new Date();

    today.setHours(0, 0, 0, 0);
    inputDate.setHours(0, 0, 0, 0);

    if (isNaN(inputDate.getTime())) {
      return null; // jeśli nieprawidłowa data, niech walidator nic nie zwraca
    }

    return inputDate < today ? { pastDate: true } : null;
  };
}
