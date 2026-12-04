import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FotosService } from '../../core/fotos.service';
import { mensajeError } from '../../core/error-message';

@Component({ selector: 'app-nueva-foto', imports: [FormsModule], templateUrl: './nueva-foto.html' })
export class NuevaFoto {
  private readonly fotosService = inject(FotosService);
  private readonly router = inject(Router);
  protected titulo = '';
  protected ruta = '';
  protected descripcion = '';
  protected calificacion = 0;
  protected etiquetas = '';
  protected readonly error = signal('');
  protected readonly cargando = signal(false);

  guardar(): void {
    this.error.set('');
    this.cargando.set(true);
    this.fotosService.crear({
      titulo: this.titulo.trim(),
      ruta: this.ruta.trim(),
      descripcion: this.descripcion.trim() || undefined,
      calificacion: Number(this.calificacion),
      etiquetas: this.etiquetas.split(',').map((tag) => tag.trim()).filter(Boolean),
    }).subscribe({
      next: () => void this.router.navigateByUrl('/'),
      error: (e: unknown) => {
        this.error.set(mensajeError(e, 'No se pudo guardar la foto. Revisa los datos e inténtalo de nuevo.'));
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }
}
