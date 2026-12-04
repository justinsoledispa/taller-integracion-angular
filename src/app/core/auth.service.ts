import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Observable, map, switchMap, tap } from 'rxjs';
import { API_URL } from './api.config';
import { Credenciales, NuevoUsuario } from './models';

interface RespuestaLogin {
  access_token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  readonly token = signal<string | null>(null);
  readonly autenticado = computed(() => this.token() !== null);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.token.set(localStorage.getItem('token'));
    }
  }

  login(credenciales: Credenciales): Observable<void> {
    return this.http
      .post<RespuestaLogin>(`${API_URL}/auth/login`, credenciales)
      .pipe(
        tap(({ access_token }) => this.guardarToken(access_token)),
        map(() => undefined),
      );
  }

  registrar(datos: NuevoUsuario): Observable<void> {
    return this.http.post(`${API_URL}/auth/registro`, datos).pipe(
      switchMap(() => this.login({ email: datos.email, password: datos.password })),
    );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) localStorage.removeItem('token');
    this.token.set(null);
  }

  private guardarToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) localStorage.setItem('token', token);
    this.token.set(token);
  }
}
