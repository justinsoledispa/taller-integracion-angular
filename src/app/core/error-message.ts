export function mensajeError(error: unknown, alternativo: string): string {
  if (typeof error !== 'object' || error === null || !('error' in error)) return alternativo;

  const cuerpo = error.error;
  if (typeof cuerpo !== 'object' || cuerpo === null || !('message' in cuerpo)) return alternativo;

  const mensaje = cuerpo.message;
  if (typeof mensaje === 'string') return mensaje;
  if (Array.isArray(mensaje)) return mensaje.flat().join('. ');
  return alternativo;
}
