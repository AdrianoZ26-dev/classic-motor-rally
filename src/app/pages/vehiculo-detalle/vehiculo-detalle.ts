import { Component, computed, inject, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../core/services/vehiculos.service';

/** Ficha técnica detallada. El parámetro :id de la ruta llega como input(). */
@Component({
  selector: 'app-vehiculo-detalle',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './vehiculo-detalle.html',
  styleUrl: './vehiculo-detalle.scss',
})
export class VehiculoDetalle {
  private readonly vehiculosService = inject(VehiculosService);

  readonly id = input.required<string>();

  protected readonly cargado = this.vehiculosService.cargado;
  protected readonly vehiculo = computed(() =>
    this.vehiculosService.vehiculos().find((v) => v.id === this.id()),
  );

  /** Antigüedad del vehículo en años. */
  protected readonly antiguedad = computed(() => {
    const v = this.vehiculo();
    return v ? new Date().getFullYear() - v.anio : 0;
  });
}
