import { HttpErrorResponse } from '@angular/common/http';
import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FotosService } from '../../core/fotos.service';
import { AuthService } from '../../core/auth.service';
import { mensajeError } from '../../core/error-message';
import { Foto } from '../../core/models';

@Component({ selector: 'app-galeria', imports: [FormsModule, DecimalPipe], templateUrl: './galeria.html' })
export class Galeria implements OnInit {
  private readonly fotosService = inject(FotosService);
  protected readonly auth = inject(AuthService);
  protected readonly fotos = signal<Foto[]>([]);
  protected readonly total = signal(0);
  protected readonly pagina = signal(1);
  protected readonly limite = 12;
  protected readonly busqueda = signal('');
  protected readonly cargando = signal(true);
  protected readonly error = signal('');
  protected readonly aviso = signal('');
  protected readonly paginas = () => Math.max(1, Math.ceil(this.total() / this.limite));

  ngOnInit(): void {
    this.cargar();
  }

  buscar(): void {
    this.pagina.set(1);
    this.cargar();
  }

  cambiarPagina(delta: number): void {
    const siguiente = this.pagina() + delta;
    if (siguiente < 1 || siguiente > this.paginas()) return;
    this.pagina.set(siguiente);
    this.cargar();
  }

  actualizarCalificacion(foto: Foto, evento: Event): void {
    const valor = Number((evento.target as HTMLInputElement).value);
    this.fotosService.actualizarCalificacion(foto.id, valor).subscribe({
      next: (actualizada) => {
        this.fotos.update((lista) => lista.map((item) => item.id === foto.id ? actualizada : item));
        this.aviso.set('Calificación actualizada.');
      },
      error: (e: unknown) => this.aviso.set(mensajeError(e, 'No se pudo actualizar la calificación.')),
    });
  }

  eliminar(foto: Foto): void {
    this.aviso.set('');
    this.fotosService.eliminar(foto.id).subscribe({
      next: () => {
        this.fotos.update((lista) => lista.filter((item) => item.id !== foto.id));
        this.total.update((cantidad) => Math.max(0, cantidad - 1));
        this.aviso.set('Foto eliminada.');
        if (this.fotos().length === 0 && this.pagina() > 1) {
          this.pagina.update((actual) => actual - 1);
          this.cargar();
        }
      },
      error: (e: unknown) => {
        const mensaje = e instanceof HttpErrorResponse && e.status === 403
          ? 'Solo un administrador puede eliminar fotos.'
          : mensajeError(e, 'No se pudo eliminar la foto.');
        this.aviso.set(mensaje);
      },
    });
  }

  private cargar(): void {
    this.cargando.set(true);
    this.error.set('');
    this.fotosService.listar({ q: this.busqueda().trim() || undefined, page: this.pagina(), limit: this.limite }).subscribe({
      next: (resultado) => {
        this.fotos.set(resultado.data);
        this.total.set(resultado.total);
        this.pagina.set(resultado.page);
      },
      error: (e: unknown) => {
        this.error.set(mensajeError(e, 'No se pudieron cargar las fotos.'));
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }
}
