import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../core/services/vehiculos.service';
import { ProgramaService } from '../../core/services/programa.service';
import { VehiculoTarjeta } from '../../shared/vehiculo-tarjeta/vehiculo-tarjeta';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, VehiculoTarjeta, DatePipe, DecimalPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private readonly vehiculosService = inject(VehiculosService);
  private readonly programaService = inject(ProgramaService);

  protected readonly destacados = this.vehiculosService.destacados;
  /** Coche que protagoniza el banner principal. */
  protected readonly cochePortada = computed(() =>
    this.vehiculosService.vehiculos().find((v) => v.id === 'jaguar-e-type-1961'),
  );
  protected readonly totalVehiculos = computed(() => this.vehiculosService.vehiculos().length);
  protected readonly programa = this.programaService.programa;

  /** Kilómetros totales de la ruta (suma de etapas). */
  protected readonly kmTotales = computed(() =>
    (this.programa()?.etapas ?? []).reduce((total, etapa) => total + etapa.distanciaKm, 0),
  );

  /** Número de tramos cronometrados de regularidad. */
  protected readonly tramos = computed(
    () => (this.programa()?.etapas ?? []).filter((e) => e.tipo === 'Tramo de regularidad').length,
  );
}
