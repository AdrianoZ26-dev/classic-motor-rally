import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // esto es complicado de entender xd pero activa el sistema de rutas de angular
    // en sus imports llama a lo que necesita y la config globar va aqui
    // Enrutado nativo de Angular para todas las secciones + /guia-estilo
    provideRouter(
      routes,
      withComponentInputBinding(), // :id de la ruta llega como input() al componente
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
    ),
    // HttpClient para leer los mock JSON de /public/data
    provideHttpClient(withFetch()),
    { provide: LOCALE_ID, useValue: 'es' },
  ],
};
