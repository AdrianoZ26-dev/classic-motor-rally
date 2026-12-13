import { Routes } from '@angular/router';

/**
 * Cada sección es un Standalone Component cargado de forma diferida (loadComponent).
 * La propiedad title cambia el <title> del documento en cada página.
 */
// la pagina se descarga solo cuando se entra no esta todo desde un principio 
// basicamente se carga por chunks como en el minecraft xd
export const routes: Routes = [
  {
    path: '',
    title: 'Inicio · Classic Motor',
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'catalogo',
    title: 'Catálogo de vehículos · Classic Motor',
    loadComponent: () => import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'catalogo/:id',
    title: 'Ficha técnica · Classic Motor',
    loadComponent: () =>
      import('./pages/vehiculo-detalle/vehiculo-detalle').then((m) => m.VehiculoDetalle),
  },
  {
    path: 'itinerario',
    title: 'Itinerario y programa · Classic Motor',
    loadComponent: () => import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción · Classic Motor',
    loadComponent: () => import('./pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo · Classic Motor',
    loadComponent: () => import('./pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
  },
  {
    path: '**',
    title: 'Página no encontrada · Classic Motor',
    loadComponent: () => import('./pages/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  },
];
