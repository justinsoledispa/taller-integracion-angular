import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { mensajeError } from '../../core/error-message';

@Component({ selector: 'app-registro', imports: [FormsModule], templateUrl: './registro.html' })
export class Registro {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected nombre = '';
  protected email = '';
  protected password = '';
  protected readonly error = signal('');
  protected readonly cargando = signal(false);

  registrar(): void {
    this.error.set('');
    this.cargando.set(true);
    this.auth.registrar({ nombre: this.nombre, email: this.email, password: this.password }).subscribe({
      next: () => void this.router.navigateByUrl('/'),
      error: (e: unknown) => {
        this.error.set(mensajeError(e, 'No se pudo crear la cuenta. Revisa los datos e inténtalo de nuevo.'));
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }
}
