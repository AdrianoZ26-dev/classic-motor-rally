import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './layout/cabecera/cabecera';
import { Pie } from './layout/pie/pie';

/** Componente raíz (Standalone): esqueleto semántico header / main / footer. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Cabecera, Pie],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /** El enlace de salto mueve el foco al <main> sin cambiar de ruta. */
  protected saltarAlContenido(evento: Event, principal: HTMLElement): void {
    evento.preventDefault();
    principal.focus();
  }
}
