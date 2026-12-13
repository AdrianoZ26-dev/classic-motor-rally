/** Un hito en el historial del vehículo. */
export interface HitoHistorial {
  anio: number;
  hito: string;
}

/** Autoría y licencia de la fotografía (Wikimedia Commons). */
export interface CreditoFoto {
  autor: string;
  licencia: string;
  urlLicencia: string;
  fuente: string;
}

export type Categoria = 'Preguerra' | 'Roadster' | 'Coupé' | 'Berlina' | 'Gran Turismo';

/** Ficha de un vehículo participante (viene de public/data/vehiculos.json). */
export interface Vehiculo {
  id: string;
  dorsal: number;
  marca: string;
  modelo: string;
  anio: number;
  categoria: Categoria;
  potenciaCv: number;
  motor: string;
  cilindradaCc: number;
  pais: string;
  velocidadMaxKmh: number;
  color: string;
  piloto: string;
  copiloto: string;
  destacado: boolean;
  descripcion: string;
  imagen: string;
  imagenAlt: string;
  historial: HitoHistorial[];
  credito: CreditoFoto;
}
