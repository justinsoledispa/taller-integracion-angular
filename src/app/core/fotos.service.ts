import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from './api.config';
import { Foto, NuevaFoto, Pagina } from './models';

export interface FiltroFotos {
  q?: string;
  page?: number;
  limit?: number;
}

@Injectable({ providedIn: 'root' })
export class FotosService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/fotos`;

  listar(filtro: FiltroFotos = {}): Observable<Pagina<Foto>> {
    let params = new HttpParams();
    for (const [clave, valor] of Object.entries(filtro)) {
      if (valor !== undefined && valor !== null && valor !== '') {
        params = params.set(clave, valor);
      }
    }
    return this.http.get<Pagina<Foto>>(this.url, { params });
  }

  crear(foto: NuevaFoto): Observable<Foto> {
    return this.http.post<Foto>(this.url, foto);
  }

  actualizarCalificacion(id: number, calificacion: number): Observable<Foto> {
    return this.http.patch<Foto>(`${this.url}/${id}`, { calificacion });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
