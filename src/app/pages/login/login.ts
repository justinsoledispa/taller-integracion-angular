import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { mensajeError } from '../../core/error-message';

@Component({ selector: 'app-login', imports: [FormsModule, RouterLink], templateUrl: './login.html' })
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected email = '';
  protected password = '';
  protected readonly error = signal('');
  protected readonly cargando = signal(false);

  ingresar(): void {
    this.error.set('');
    this.cargando.set(true);
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => void this.router.navigateByUrl('/'),
      error: (e: unknown) => {
        this.error.set(mensajeError(e, 'Correo o contraseña incorrectos.'));
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }
}
