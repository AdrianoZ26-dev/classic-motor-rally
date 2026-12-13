import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Programa } from '../models/programa.model';

/** Lee el programa oficial (cronograma + etapas) desde el mock JSON. */
@Injectable({ providedIn: 'root' })
export class ProgramaService {
  private readonly http = inject(HttpClient);

  readonly programa = toSignal(this.http.get<Programa>('data/programa.json'));
}
