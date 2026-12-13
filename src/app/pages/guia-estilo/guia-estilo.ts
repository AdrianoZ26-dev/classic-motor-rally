import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { VehiculosService } from '../../core/services/vehiculos.service';
import { VehiculoTarjeta } from '../../shared/vehiculo-tarjeta/vehiculo-tarjeta';

interface MuestraColor {
  token: string;
  nombre: string;
  uso: string;
  hex: string;
  contrasteBlanco: number;
  contrasteTinta: number;
}

/**
 * Guía de estilo interactiva.
 * Lee EN VIVO las custom properties que _base.scss genera a partir de _variables.scss,
 * así que si se cambia un token, la guía se actualiza sola.
 */
@Component({
  selector: 'app-guia-estilo',
  standalone: true,
  imports: [VehiculoTarjeta],
  templateUrl: './guia-estilo.html',
  styleUrl: './guia-estilo.scss',
})
export class GuiaEstilo {
  private readonly vehiculosService = inject(VehiculosService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly vehiculoEjemplo = computed(() => this.vehiculosService.vehiculos()[0]);

  private readonly tokensColor: Omit<MuestraColor, 'hex' | 'contrasteBlanco' | 'contrasteTinta'>[] = [
    { token: 'verde-carreras', nombre: '$color-verde-carreras', uso: 'Color primario, cabecera, botones' },
    { token: 'verde-oscuro', nombre: '$color-verde-oscuro', uso: 'Títulos, hover de botón primario' },
    { token: 'burdeos', nombre: '$color-burdeos', uso: 'Secundario, enlaces, foco sobre claro' },
    { token: 'burdeos-oscuro', nombre: '$color-burdeos-oscuro', uso: 'Hover del secundario' },
    { token: 'cuero', nombre: '$color-cuero', uso: 'Acentos, bordes de tarjeta' },
    { token: 'cuero-claro', nombre: '$color-cuero-claro', uso: 'Subrayados decorativos' },
    { token: 'cromo', nombre: '$color-cromo', uso: 'Botón cromado, marcos' },
    { token: 'cromo-oscuro', nombre: '$color-cromo-oscuro', uso: 'Bordes de controles' },
    { token: 'laton', nombre: '$color-laton', uso: 'Foco y destacados sobre fondo oscuro' },
    { token: 'marfil', nombre: '$color-marfil', uso: 'Texto claro sobre fondos oscuros' },
    { token: 'papel', nombre: '$color-papel', uso: 'Fondo de página y superficies' },
    { token: 'tinta', nombre: '$color-tinta', uso: 'Texto principal, pie de página' },
  ];

  protected readonly paleta = signal<MuestraColor[]>([]);
  protected readonly anchoVentana = signal(0);

  /** Punto de ruptura activo según el ancho actual (útil en la defensa). */
  protected readonly puntoActivo = computed(() => {
    const ancho = this.anchoVentana();
    if (ancho >= 1440) return 'Escritorio (≥ 1440px)';
    if (ancho >= 768) return 'Tablet (≥ 768px)';
    return 'Móvil (base, 375px)';
  });

  protected readonly escalaTipografica = [
    { etiqueta: 'h1', token: '$texto-2xl → $texto-3xl', ejemplo: 'Rally Classic Motor' },
    { etiqueta: 'h2', token: '$texto-xl → $texto-2xl', ejemplo: 'Vehículos destacados' },
    { etiqueta: 'h3', token: '$texto-md → $texto-lg', ejemplo: 'Ficha técnica' },
  ];

  protected readonly espacios = [1, 2, 3, 4, 5, 6, 7, 8];

  protected readonly estadosBoton = [
    { modificador: '', texto: 'Normal' },
    { modificador: 'boton--hover', texto: 'Hover' },
    { modificador: 'boton--foco', texto: 'Foco (teclado)' },
    { modificador: 'boton--activo', texto: 'Activo' },
    { modificador: 'boton--deshabilitado', texto: 'Deshabilitado' },
  ];

  protected readonly variantesBoton = [
    { modificador: '', texto: 'Primario' },
    { modificador: 'boton--secundario', texto: 'Secundario' },
    { modificador: 'boton--contorno', texto: 'Contorno' },
    { modificador: 'boton--cromado', texto: 'Cromado' },
  ];

  constructor() {
    // Solo en el navegador, tras pintar: leer tokens y escuchar el tamaño de ventana
    afterNextRender(() => {
      this.leerPaleta();
      const actualizar = () => this.anchoVentana.set(window.innerWidth);
      actualizar();
      window.addEventListener('resize', actualizar);
      this.destroyRef.onDestroy(() => window.removeEventListener('resize', actualizar));
    });
  }


  /** Navega a una sección de la guía y le pasa el foco. */
  protected irA(id: string): void {
    const destino = document.getElementById(id);
    destino?.scrollIntoView({ behavior: "smooth" });
    destino?.focus({ preventScroll: true });
  }

  private leerPaleta(): void {
    const estilos = getComputedStyle(document.documentElement);
    this.paleta.set(
      this.tokensColor.map((t) => {
        const hex = estilos.getPropertyValue(`--color-${t.token}`).trim();
        return {
          ...t,
          hex,
          contrasteBlanco: this.contraste(hex, '#ffffff'),
          contrasteTinta: this.contraste(hex, '#1d1b18'),
        };
      }),
    );
  }

  /** Ratio de contraste WCAG 2.x entre dos colores hexadecimales. */
  private contraste(a: string, b: string): number {
    const [l1, l2] = [this.luminancia(a), this.luminancia(b)].sort((x, y) => y - x);
    return Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
  }

  private luminancia(hex: string): number {
    const valor = hex.replace('#', '');
    const canales = [0, 2, 4].map((i) => parseInt(valor.substring(i, i + 2), 16) / 255);
    const [r, g, bl] = canales.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  }
}
