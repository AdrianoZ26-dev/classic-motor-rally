import { Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  antiguedadMinimaValidator,
  dniValidator,
  edadMinimaValidator,
} from '../../core/validators/validadores';

interface ResumenInscripcion {
  nombre: string;
  vehiculo: string;
  email: string;
}

/** Formulario de inscripción con validación (Reactive Forms). */
@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  private readonly fb = inject(FormBuilder);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly anioMaximo = new Date().getFullYear() - 30;
  protected readonly categorias = ['Preguerra', 'Roadster', 'Coupé', 'Berlina', 'Gran Turismo'];

  /** true tras el primer intento de envío: a partir de ahí se muestran todos los errores. */
  protected readonly intentoEnvio = signal(false);
  protected readonly resumen = signal<ResumenInscripcion | null>(null);

  protected readonly formulario = this.fb.nonNullable.group({
    participante: this.fb.nonNullable.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellidos: ['', [Validators.required, Validators.minLength(2)]],
      dni: ['', [Validators.required, dniValidator()]],
      fechaNacimiento: ['', [Validators.required, edadMinimaValidator(18)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[6789]\d{8}$/)]],
      copiloto: [''],
    }),
    vehiculo: this.fb.nonNullable.group({
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1900), antiguedadMinimaValidator(30)]],
      categoria: ['', Validators.required],
      matricula: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9 -]{4,10}$/)]],
      potencia: ['', [Validators.required, Validators.min(5), Validators.max(600)]],
    }),
    comentarios: ['', Validators.maxLength(300)],
    aceptaReglamento: [false, Validators.requiredTrue],
  });

  /** Mensajes de error legibles para cada validador. */
  private readonly mensajes: Record<string, (e: any) => string> = {
    required: () => 'Este campo es obligatorio.',
    requiredTrue: () => 'Debes aceptar el reglamento para inscribirte.',
    minlength: (e) => `Introduce al menos ${e.requiredLength} caracteres.`,
    maxlength: (e) => `Máximo ${e.requiredLength} caracteres.`,
    email: () => 'Introduce un correo electrónico válido (ej.: nombre@dominio.es).',
    pattern: () => 'El formato no es válido.',
    min: (e) => `El valor mínimo es ${e.min}.`,
    max: (e) => `El valor máximo es ${e.max}.`,
    dni: (e) => (e === 'letra' ? 'La letra del DNI/NIE no es correcta.' : 'Formato: 8 números y una letra (ej.: 12345678Z).'),
    edadMinima: (e) => `Debes tener al menos ${e} años.`,
    antiguedad: (e) => `Solo se admiten vehículos fabricados en ${e} o antes.`,
  };

  /** Devuelve el primer mensaje de error del control, o null si no hay que mostrarlo. */
  protected error(ruta: string): string | null {
    const control = this.formulario.get(ruta);
    if (!control || control.valid || !(control.touched || this.intentoEnvio())) return null;
    const [clave, valor] = Object.entries(control.errors ?? {})[0] ?? [];
    return clave ? (this.mensajes[clave]?.(valor) ?? 'Valor no válido.') : null;
  }

  protected enviar(): void {
    this.intentoEnvio.set(true);
    this.formulario.markAllAsTouched();

    if (this.formulario.invalid) {
      // Tras repintar (ya con aria-invalid), lleva el foco al primer campo con error
      afterNextRender(
        () => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        { injector: this.injector },
      );
      return;
    }

    const { participante, vehiculo } = this.formulario.getRawValue();
    this.resumen.set({
      nombre: `${participante.nombre} ${participante.apellidos}`,
      vehiculo: `${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.anio})`,
      email: participante.email,
    });
    this.formulario.reset();
    this.intentoEnvio.set(false);
  }

  protected nuevaInscripcion(): void {
    this.resumen.set(null);
  }
}
