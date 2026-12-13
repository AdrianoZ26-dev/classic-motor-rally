import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrada',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion">
      <div class="seccion__contenedor">
        <p class="seccion__antetitulo">Error 404</p>
        <h1 class="seccion__titulo">Te has salido de la ruta</h1>
        <p class="seccion__intro">La página que buscas no existe. Vuelve al punto de control más cercano.</p>
        <a class="boton" routerLink="/">Volver al inicio</a>
      </div>
    </section>
  `,
})
export class NoEncontrada {}
