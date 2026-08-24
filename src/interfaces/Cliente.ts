export type TipoDocumento = 'CC' | 'CE' | 'TI' | 'NIT' | 'PPT'

export interface Cliente {
  id_usuario: string
  tipo_documento: TipoDocumento
  nombres_usuario: string
  apellidos_usuario: string
  telefono_usuario: string
}