export interface Etiqueta {
  id: number;
  texto: string;
}

export interface Foto {
  id: number;
  titulo: string;
  descripcion: string | null;
  fotografo: string | null;
  calificacion: number;
  ruta: string;
  etiquetas: Etiqueta[];
}

export interface Pagina<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface NuevaFoto {
  titulo: string;
  ruta: string;
  descripcion?: string;
  calificacion: number;
  etiquetas: string[];
}

export interface Credenciales {
  email: string;
  password: string;
}

export interface NuevoUsuario extends Credenciales {
  nombre: string;
}
