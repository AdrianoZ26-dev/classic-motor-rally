# I Rally & Concentración Histórica Classic Motor

Web oficial (frontend) del **I Rally & Concentración Histórica Classic Motor**, encargada por la asociación Classic Motor Club. Es el trabajo evaluable **DIW-T1** (DAW, Joyfe, Navidad 2026/2027).

- **Repositorio público:** https://github.com/AdrianoZ26-dev/classic-motor-rally
- **Aplicación en producción:** https://adrianoz26-dev.github.io/classic-motor-rally/
- **Guía de estilo:** https://adrianoz26-dev.github.io/classic-motor-rally/guia-estilo

## Tecnologías

- Angular 22 con **Standalone Components** únicamente (no hay ningún `NgModule`).
- Enrutado con `provideRouter` (`src/app/app.config.ts`) y carga diferida (`loadComponent`).
- Estado reactivo con **Signals** (`signal`, `computed`) para filtrar el catálogo en tiempo real.
- Datos de un **mock JSON** local: `public/data/vehiculos.json` y `public/data/programa.json`, leídos con `HttpClient` y convertidos a Signal con `toSignal`.
- **SCSS modular** con los tokens centralizados en `src/styles/_variables.scss`.
- Maquetación propia con **Flexbox y CSS Grid**, sin frameworks CSS.
- Metodología **BEM** en HTML y SCSS, con un máximo de 3 niveles de anidamiento.

## Páginas y rutas

| Ruta | Componente | Contenido |
|------|-----------|-----------|
| `/` | `pages/inicio` | Banner principal, cifras, vehículos destacados y mapa interactivo (OpenStreetMap) del punto de encuentro |
| `/catalogo` | `pages/catalogo` | Catálogo con filtros por texto, categoría, época y potencia, y ordenación |
| `/catalogo/:id` | `pages/vehiculo-detalle` | Ficha técnica (año, categoría, potencia, motor…) e historial |
| `/itinerario` | `pages/itinerario` | Cronograma filtrable por tipo de actividad, mapa SVG de etapas y tabla de tramos |
| `/inscripcion` | `pages/inscripcion` | Formulario de piloto y vehículo con validación (Reactive Forms y validadores propios) |
| `/guia-estilo` | `pages/guia-estilo` | Tokens en vivo (paleta y contraste WCAG), tipografía, espaciados, botones en todos sus estados y componentes base |
| `**` | `pages/no-encontrada` | Página 404 |

## Estructura

```
src/
├── index.html                 ← <html lang="es">, fuentes
├── styles.scss                ← punto de entrada de estilos globales
├── styles/
│   ├── _variables.scss        ← TOKENS: colores, fuentes, espaciados, breakpoints
│   ├── _mixins.scss           ← desde(movil|tablet|escritorio), foco, contenedor
│   ├── _base.scss             ← reset, tipografía, :focus-visible, custom properties
│   ├── _botones.scss          ← bloque .boton y sus modificadores
│   └── _componentes.scss      ← .seccion, .insignia, .campo, .alerta, .dato-tecnico
└── app/
    ├── app.config.ts          ← provideRouter + provideHttpClient
    ├── app.routes.ts          ← todas las rutas
    ├── core/                  ← modelos, servicios (Signals) y validadores
    ├── layout/                ← cabecera (nav responsive) y pie
    ├── shared/                ← tarjeta de vehículo reutilizable
    └── pages/                 ← una carpeta por página
public/
├── data/                      ← mock JSON
└── img/vehiculos/fotos/       ← fotografías reales (Wikimedia Commons)
```

## Responsive (Mobile-First)

Los estilos base son para móvil (**375px**) y se amplían con `@include desde(tablet)` → `@media (min-width: 768px)` y `@include desde(escritorio)` → `@media (min-width: 1440px)`. En `/guia-estilo` se ve en vivo el ancho de la ventana y el punto de ruptura activo.

## Accesibilidad

- HTML5 semántico: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `address`, `dl`.
- `lang="es"` en `<html>` y `alt` descriptivo en todas las imágenes.
- Anillo de foco visible con `:focus-visible` (burdeos sobre fondo claro y latón sobre fondo oscuro).
- Enlace «Saltar al contenido», `aria-current` en el menú, `aria-expanded` en el botón del menú móvil, `aria-live` en el contador del catálogo y `aria-invalid`/`aria-describedby` en el formulario, que además lleva el foco al primer campo con error.
- Contrastes calculados con la fórmula WCAG y respeto a `prefers-reduced-motion`.

## Ejecutar en local

```bash
npm install
npm start          # http://localhost:4200
npm run build      # genera dist/classic-motor/browser
```

## Despliegue

Cada push a `main` lanza `.github/workflows/deploy.yml`. El workflow compila la app con `--base-href /classic-motor-rally/`, copia `index.html` a `404.html` para que las rutas de Angular se puedan abrir directamente y publica el resultado en GitHub Pages.

## Créditos de las fotografías

Las fotos de los vehículos proceden de **Wikimedia Commons** y se usan según sus licencias Creative Commons. Son imágenes de referencia de cada modelo, no de los coches inscritos, y el crédito aparece también en las tarjetas y en cada ficha técnica. Se han redimensionado a 900 px de ancho y no se han modificado de ninguna otra forma.

| Vehículo | Autor (enlace al original) | Licencia |
|----------|---------------------------|----------|
| Bentley 4½ Litre | [DeFacto](https://commons.wikimedia.org/wiki/File:Bentley_4%C2%BD_Litre_1929.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Mercedes-Benz 300 SL «Alas de Gaviota» | [Bahnfrend](https://commons.wikimedia.org/wiki/File:Fox_Classic_Car_Collection,_2008_(02).JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Porsche 356 A Speedster | [Lothar Spurzem](https://commons.wikimedia.org/wiki/File:Porsche_356_A_Speedster_(2013-09-15_Spu).JPG) | [CC BY-SA 2.0 de](https://creativecommons.org/licenses/by-sa/2.0/de/deed.en) |
| Jaguar E-Type Serie 1 3.8 | [DeFacto](https://commons.wikimedia.org/wiki/File:Jaguar_E-Type_Series_1_3.8_Litre_1961.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Austin-Healey 3000 Mk II | [SG2012](https://commons.wikimedia.org/wiki/File:Austin_Healey_3000_Mk_II_(1963)_-_15033636981.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| Triumph TR4 | [Vauxford](https://commons.wikimedia.org/wiki/File:1962_Triumph_TR4_2.1_Front.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| SEAT 600 D | [Matti Blume](https://commons.wikimedia.org/wiki/File:Seat_600,_Techno-Classica_2018,_Essen_(IMG_9761).jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Alfa Romeo Giulia Sprint GT | [Rutger van der Maar](https://commons.wikimedia.org/wiki/File:1965_Alfa_Romeo_Giulia_Sprint_GT_1600_NL_01.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| Ford Mustang Fastback | [MrWalkr](https://commons.wikimedia.org/wiki/File:1966_Ford_Mustang_Fastback_LC24.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Citroën DS 21 Pallas | [Klugschnacker](https://commons.wikimedia.org/wiki/File:Bornholm_Rundt_2012_(2012-07-08),_by_Klugschnacker_modified.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Lancia Fulvia Coupé Rallye 1.3 S | [Calreyn88](https://commons.wikimedia.org/wiki/File:1969_Lancia_Fulvia_1.3_S_Rallye.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| Alpine A110 1600 S | [MrWalkr](https://commons.wikimedia.org/wiki/File:1971_Alpine_A110_1600_S_LC23.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Porsche 911 2.4 S | [Thesupermat](https://commons.wikimedia.org/wiki/File:R%C3%A9tromobile_2015_-_Porsche_911_2.4_S_Coup%C3%A9_-_1973_-_001.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| BMW 2002 Turbo | [Herranderssvensson](https://commons.wikimedia.org/wiki/File:1974_BMW_2002_turbo.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Volkswagen Escarabajo «Oval» | [Palauenc05](https://commons.wikimedia.org/wiki/File:VW_Oval_1957.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| MG TA Midget | [Rudolf Stricker](https://commons.wikimedia.org/wiki/File:MG_TA_side_20020707.jpg) | [CC BY-SA 3.0](http://creativecommons.org/licenses/by-sa/3.0/) |

## Declaración de uso de herramientas de apoyo e Inteligencia Artificial

**Herramientas consultadas**

- **Claude Code (modelo Claude Opus 5.5, de Anthropic)**, asistente de programación con IA usado desde la terminal.
- Documentación oficial de Angular (angular.dev), MDN Web Docs y las pautas WCAG 2.2 del W3C.
- Wikimedia Commons (fotografías de los vehículos, con licencias Creative Commons).
- Google Fonts (Playfair Display, Source Sans 3 e IBM Plex Mono) y OpenStreetMap (mapa embebido).

**Áreas del código en las que ayudó la IA**

- Creación inicial del proyecto con Angular CLI y organización de carpetas.
- Propuesta de la paleta y de los tokens de `_variables.scss`, de los mixins de breakpoints y de los estilos BEM de los componentes.
- Componentes de las páginas: filtrado del catálogo con `signal`/`computed`, formulario con validadores propios (DNI/NIE, edad mínima, antigüedad del vehículo), mapa SVG del itinerario y guía de estilo que lee los tokens en vivo.
- Datos de ejemplo de los JSON (participantes, historiales y programa ficticios).
- Búsqueda de fotografías con licencia libre en Wikimedia Commons (a través de su API), comprobación visual de que cada foto corresponde al modelo, redacción de los textos `alt` y de los créditos.
- Workflow de despliegue en GitHub Pages y este README.

**Validaciones realizadas**

- Compilación de producción (`ng build`) sin errores.
- Capturas a 375px, 768px y 1440px de todas las páginas, comprobando que no hay desbordamiento horizontal.
- Pruebas automáticas en navegador (Playwright): filtros del catálogo (texto, sin tildes, categoría, época, limpiar), formulario con datos no válidos y válidos, foco en el primer error y filtro del cronograma.
- Script que mide el anidamiento SCSS: ningún archivo supera los 3 niveles.
- Navegación con teclado (Tab, enlace de salto, menú móvil) y anillo de foco visible comprobados en navegador; 0 imágenes sin `alt`.
- Revisión del código por parte del alumno antes de la entrega.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
