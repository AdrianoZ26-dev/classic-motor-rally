import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const LETRAS_DNI = 'TRWAGMYFPDXBNJZSQVHLCKE';

/** DNI o NIE español con letra de control correcta. */
export function dniValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value ?? '').toUpperCase().trim();
    if (!valor) return null; // lo comprueba "required"
    const formato = /^[XYZ\d]\d{7}[A-Z]$/;
    if (!formato.test(valor)) return { dni: 'formato' };
    const numero = valor.slice(0, 8).replace('X', '0').replace('Y', '1').replace('Z', '2');
    const letra = LETRAS_DNI[Number(numero) % 23];
    return letra === valor[8] ? null : { dni: 'letra' };
  };
}

/** La fecha de nacimiento debe corresponder a una edad mínima. */
export function edadMinimaValidator(edad: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const nacimiento = new Date(control.value);
    const limite = new Date();
    limite.setFullYear(limite.getFullYear() - edad);
    return nacimiento <= limite ? null : { edadMinima: edad };
  };
}

/** Un vehículo histórico debe tener al menos N años de antigüedad. */
export function antiguedadMinimaValidator(anios: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const anio = Number(control.value);
    if (!control.value) return null;
    const maximo = new Date().getFullYear() - anios;
    return anio <= maximo ? null : { antiguedad: maximo };
  };
}
