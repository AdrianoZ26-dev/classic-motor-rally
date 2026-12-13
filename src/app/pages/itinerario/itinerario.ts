import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { ProgramaService } from '../../core/services/programa.service';
import { TipoActividad } from '../../core/models/programa.model';

interface Segmento {
  numero: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  regularidad: boolean;
}

@Component({
  selector: 'app-itinerario',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario {
  private readonly programaService = inject(ProgramaService);
  protected readonly programa = this.programaService.programa;

  protected readonly tipos: { valor: TipoActividad | 'todas'; texto: string }[] = [
    { valor: 'todas', texto: 'Todo' },
    { valor: 'rally', texto: 'Rally' },
    { valor: 'concentracion', texto: 'Concentración' },
    { valor: 'social', texto: 'Social' },
    { valor: 'logistica', texto: 'Logística' },
  ];

  /** Filtro del cronograma por tipo de actividad. */
  protected readonly tipoSeleccionado = signal<TipoActividad | 'todas'>('todas');

  protected readonly actividades = computed(() => {
    const tipo = this.tipoSeleccionado();
    const lista = this.programa()?.cronograma ?? [];
    return tipo === 'todas' ? lista : lista.filter((a) => a.tipo === tipo);
  });

  protected readonly etapas = computed(() => this.programa()?.etapas ?? []);

  /** Segmentos de línea del mapa: de la salida de cada etapa a la siguiente (o a meta). */
  protected readonly segmentos = computed<Segmento[]>(() => {
    const p = this.programa();
    if (!p) return [];
    return p.etapas.map((e, i) => {
      const destino = p.etapas[i + 1] ?? p.meta;
      return {
        numero: e.numero,
        x1: e.x,
        y1: e.y,
        x2: destino.x,
        y2: destino.y,
        regularidad: e.tipo === 'Tramo de regularidad',
      };
    });
  });

  protected readonly kmTotales = computed(() =>
    this.etapas().reduce((total, e) => total + e.distanciaKm, 0),
  );

  protected readonly nombresTipo: Record<TipoActividad, string> = {
    rally: 'Rally',
    concentracion: 'Concentración',
    social: 'Social',
    logistica: 'Logística',
  };
}
