import { Component, computed, inject, signal } from '@angular/core';
import { VehiculosService } from '../../core/services/vehiculos.service';
import { Vehiculo } from '../../core/models/vehiculo.model';
import { VehiculoTarjeta } from '../../shared/vehiculo-tarjeta/vehiculo-tarjeta';

type Orden = 'dorsal' | 'anio-asc' | 'anio-desc' | 'potencia-desc';

interface Epoca {
  valor: string;
  texto: string;
  desde: number;
  hasta: number;
}

/**
 * Catálogo interactivo.
 * Estado local con Signals: cada filtro es un signal() y la lista visible
 * es un computed() que se recalcula solo cuando cambia alguna de sus dependencias.
 */
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [VehiculoTarjeta],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly vehiculosService = inject(VehiculosService);

  // ---- Datos de origen (Signal de solo lectura del servicio) ----
  protected readonly vehiculos = this.vehiculosService.vehiculos;
  protected readonly cargado = this.vehiculosService.cargado;

  // Las signals son variables que cambian de valor y notifica a Angular
  // se cambian con texto.set asi angular sabe que cambiar en la pantalla
  // ---- Estado de los filtros (signals escribibles) ----
  protected readonly texto = signal('');
  protected readonly categoria = signal('todas');
  protected readonly epoca = signal('todas');
  protected readonly potenciaMinima = signal(0);
  protected readonly orden = signal<Orden>('dorsal');

  protected readonly epocas: Epoca[] = [
    { valor: 'preguerra', texto: 'Anteriores a 1946', desde: 0, hasta: 1945 },
    { valor: '50', texto: 'Años 50', desde: 1946, hasta: 1959 },
    { valor: '60', texto: 'Años 60', desde: 1960, hasta: 1969 },
    { valor: '70', texto: 'Años 70', desde: 1970, hasta: 1979 },
  ];

  // ---- Estado derivado (computed) ----

  /** Categorías únicas presentes en los datos, para el desplegable. */
  protected readonly categorias = computed(() =>
    [...new Set(this.vehiculos().map((v) => v.categoria))].sort(),
  );

  /** Potencia máxima de la flota, para el tope del control deslizante. */
  protected readonly potenciaMaxima = computed(() =>
    Math.max(0, ...this.vehiculos().map((v) => v.potenciaCv)),
  );

  // los computed se recalculan cuando una signal cambia y asi se recalculan
  // si no cambia solo reutiliza lo que ya tenia
  /** Lista filtrada y ordenada en tiempo real. */
  protected readonly vehiculosFiltrados = computed(() => {
    const texto = this.normalizar(this.texto());
    const categoria = this.categoria();
    const epoca = this.epocas.find((e) => e.valor === this.epoca());
    const potencia = this.potenciaMinima();

    const resultado = this.vehiculos().filter(
      (v) =>
        (texto === '' || this.normalizar(`${v.marca} ${v.modelo} ${v.pais}`).includes(texto)) &&
        (categoria === 'todas' || v.categoria === categoria) &&
        (!epoca || (v.anio >= epoca.desde && v.anio <= epoca.hasta)) &&
        v.potenciaCv >= potencia,
    );

    return this.ordenar(resultado, this.orden());
  });

  protected readonly totalResultados = computed(() => this.vehiculosFiltrados().length);

  protected readonly hayFiltrosActivos = computed(
    () =>
      this.texto() !== '' ||
      this.categoria() !== 'todas' ||
      this.epoca() !== 'todas' ||
      this.potenciaMinima() > 0,
  );

  // ---- Acciones ----
  protected leerValor(evento: Event): string {
    return (evento.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected cambiarOrden(valor: string): void {
    this.orden.set(valor as Orden);
  }

  protected limpiarFiltros(): void {
    this.texto.set('');
    this.categoria.set('todas');
    this.epoca.set('todas');
    this.potenciaMinima.set(0);
  }

  private ordenar(lista: Vehiculo[], orden: Orden): Vehiculo[] {
    const copia = [...lista];
    switch (orden) {
      case 'anio-asc':
        return copia.sort((a, b) => a.anio - b.anio);
      case 'anio-desc':
        return copia.sort((a, b) => b.anio - a.anio);
      case 'potencia-desc':
        return copia.sort((a, b) => b.potenciaCv - a.potenciaCv);
      default:
        return copia.sort((a, b) => a.dorsal - b.dorsal);
    }
  }

  // Esto es para mejorar el resultado del buscador
  /** Minúsculas y sin tildes, para que "citroen" encuentre "Citroën". */
  private normalizar(valor: string): string {
    return valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
