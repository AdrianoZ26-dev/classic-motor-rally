import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../core/models/vehiculo.model';

/** Tarjeta descriptiva reutilizable (portada y catálogo). */
@Component({
  selector: 'app-vehiculo-tarjeta',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './vehiculo-tarjeta.html',
  styleUrl: './vehiculo-tarjeta.scss',
})
export class VehiculoTarjeta {
  readonly vehiculo = input.required<Vehiculo>();
}
