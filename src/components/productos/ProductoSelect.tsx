import type { Producto } from '../../interfaces/Producto'

interface ProductoSelectProps {
  productos: Producto[]
}

export function ProductoSelect({ productos }: ProductoSelectProps) {
  return (
    <select>
      <option value="">Selecciona un producto</option>

      {productos.map((producto) => (
        <option key={producto.id} value={producto.id}>
          {producto.nombre}
        </option>
      ))}
    </select>
  )
}