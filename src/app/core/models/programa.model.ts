export type TipoActividad = 'logistica' | 'concentracion' | 'rally' | 'social';

export interface Actividad {
  hora: string;
  titulo: string;
  descripcion: string;
  lugar: string;
  tipo: TipoActividad;
}

export interface Etapa {
  numero: number;
  nombre: string;
  tipo: 'Enlace' | 'Tramo de regularidad';
  distanciaKm: number;
  mediaKmh: number | null;
  salida: string;
  lugarSalida: string;
  x: number;
  y: number;
}

export interface Programa {
  fecha: string;
  puntoEncuentro: { nombre: string; direccion: string; lat: number; lon: number };
  cronograma: Actividad[];
  etapas: Etapa[];
  meta: { nombre: string; x: number; y: number };
}
