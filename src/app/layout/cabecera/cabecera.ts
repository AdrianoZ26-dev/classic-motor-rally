import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface EnlaceMenu {
  ruta: string;
  texto: string;
  exacto: boolean;
}

@Component({
  selector: 'app-cabecera',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.scss',
})
export class Cabecera {
  /** Estado local del menú móvil. */
  protected readonly menuAbierto = signal(false);

  protected readonly enlaces: EnlaceMenu[] = [
    { ruta: '/', texto: 'Inicio', exacto: true },
    { ruta: '/catalogo', texto: 'Catálogo', exacto: false },
    { ruta: '/itinerario', texto: 'Itinerario', exacto: false },
    { ruta: '/inscripcion', texto: 'Inscripción', exacto: false },
    { ruta: '/guia-estilo', texto: 'Guía de estilo', exacto: false },
  ];

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  protected cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
