export type EstadoAlquiler =
  | "pendiente"
  | "activo"
  | "vencido"
  | "recogido"
  | "cancelado";

export interface Alquiler {
  id: number;
  nombreCliente: string;
  barrio: string;
  telefono: string;
  estado: EstadoAlquiler;
  /** Fecha en formato ISO (yyyy-mm-dd) */
  fechaInicio: string;
  /** Fecha en formato ISO (yyyy-mm-dd) */
  fechaFin: string;
}
