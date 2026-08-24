import type { Producto } from '../../interfaces/Producto'

interface ProductoSelectProps {
  productos: Producto[]
  onProductoChange: (productoId: number) => void
}

export function ProductoSelect({ productos, onProductoChange }: ProductoSelectProps) {
  return (
    <select onChange={(e) => onProductoChange(Number(e.target.value))}>

      <option value="">Selecciona un producto</option>

      {productos.map((producto) => (
        <option key={producto.id} value={producto.id}>
          {producto.nombre}
        </option>
      ))}
    </select>
  )
}