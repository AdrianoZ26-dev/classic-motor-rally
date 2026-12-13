import { Injectable, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Vehiculo } from '../models/vehiculo.model';

/**
 * Lee el mock JSON de vehículos una sola vez y lo expone como Signal.
 * La ruta es relativa (sin "/" inicial) para que funcione con cualquier base href.
 */
@Injectable({ providedIn: 'root' })
export class VehiculosService {
  private readonly http = inject(HttpClient);

  // esto devuelve un observable que empieza con [] y luego se llena leyendo el json
  /** Lista completa de vehículos (array vacío mientras carga). */
  readonly vehiculos = toSignal(this.http.get<Vehiculo[]>('data/vehiculos.json'), {
    initialValue: [] as Vehiculo[],
  });

  /** Vehículos marcados como destacados para la portada. */
  readonly destacados = computed(() => this.vehiculos().filter((v) => v.destacado));

  /** true cuando ya han llegado los datos. */
  readonly cargado = computed(() => this.vehiculos().length > 0);

  buscarPorId(id: string): Vehiculo | undefined {
    return this.vehiculos().find((v) => v.id === id);
  }
}
