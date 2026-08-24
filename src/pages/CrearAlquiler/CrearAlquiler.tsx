import {
  Box,
  Button,
  Checkbox,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useState } from 'react'
import { productos } from '../../data/productos'
import { ProductoSelect } from '../../components/productos/ProductoSelect'
import type { DetalleProducto } from '../../interfaces/DetalleProducto'

export function CrearAlquiler() {
const [busquedaCliente, setBusquedaCliente] = useState<string>('')
const [detallesProducto, setDetallesProducto] = useState<DetalleProducto[]>([
  {
    productoId: null,
    cantidad: 1,
  },
])
const [seLleva, setSeLleva] = useState<boolean>(false)
const [seRecoge, setSeRecoge] = useState<boolean>(false)
const [tiempoAlquiler, setTiempoAlquiler] = useState<number>(1)

const costoEntrega = seLleva ? 15000 : 0
const costoRecogida = seRecoge ? 15000 : 0

const totalProductos = detallesProducto.reduce((total, detalle) => {
  const productoActual = productos.find(
    (producto) => producto.id === detalle.productoId
  )

  const precioConjunto = productoActual
    ? productoActual.precioBase * detalle.cantidad
    : 0

  return total + precioConjunto
}, 0)
{/*agregar la fila del producto*/}
const agregarProducto = () => {
  if (detallesProducto.length >= productos.length) {
    return alert('No se pueden agregar más productos. Todos los productos ya han sido seleccionados.')
  }

  setDetallesProducto((detallesActuales) => [
    ...detallesActuales,
    {
      productoId: null,
      cantidad: 1,
    },
  ])
}
const eliminarProducto = (indiceAEliminar: number) => {
  if (detallesProducto.length === 1) 
      {
      return alert('Debe haber al menos un producto en el alquiler.')
      }
  setDetallesProducto((detallesActuales) =>
    detallesActuales.filter(
      (_, indice) => indice !== indiceAEliminar
    )
  )
} 
  return (
    <Box maxW="1000px" mx="auto" p={{ base: 4, md: 8 }}>
      {/* Encabezado */}
      <Stack gap={2} mb={8}>
        <Heading size="2xl">Crear alquiler</Heading>
        <Text color="gray.600">
          Registra la información necesaria para crear un nuevo alquiler.
        </Text>
      </Stack>

      {/* Cliente */}
      <Box mb={8}>
        <Heading size="lg" mb={4}>
          Cliente
        </Heading>

        <Stack gap={4}>
          <Box>
            <Text mb={2} fontWeight="medium">
              Buscar cliente
            </Text>

            <Input
              placeholder="Escribe el nombre del cliente..."
              value={busquedaCliente}
              onChange={(e) => setBusquedaCliente(e.target.value)}
            />            
          </Box>

          {/* Vista previa del cliente seleccionado */}
          <Box
            borderWidth="1px"
            borderRadius="md"
            p={4}
          >
            <Stack gap={1}>
              <Text fontWeight="bold">Cliente seleccionado</Text>
              <Text>{busquedaCliente}</Text>
              <Text color="gray.400">
                Teléfono: 300 123 4567
              </Text>

              <Button
                alignSelf="flex-start"
                variant="outline"
                size="sm"
                mt={2}
              >
                Editar datos del cliente
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Box>

      {/* Datos del alquiler */}
      <Box mb={8}>
        <Heading size="lg" mb={4}>
          Datos del alquiler
        </Heading>

        <Stack gap={4}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            <Box>
              <Text mb={2} fontWeight="medium">
                Dirección
              </Text>
              <Input placeholder="Dirección donde se realizará el alquiler" />
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">
                Barrio
              </Text>
              <Input placeholder="Barrio" />
            </Box>
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            <Box>
              <Text mb={2} fontWeight="medium">
                Fecha de inicio
              </Text>
              <Input type="date" />
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">
                Tiempo de alquiler
              </Text>
              <Input
                type="number"
                min={1}
                placeholder="Cantidad de semanas"
                value={tiempoAlquiler}
                onChange={(e) => setTiempoAlquiler(parseInt(e.target.value) || 1)}
              />
            </Box>
          </SimpleGrid>
        </Stack>
      </Box>

      {/* Logística */}
      <Box mb={8}>
        <Heading size="lg" mb={4}>
          Logística
        </Heading>

        <HStack gap={8}>
          <Checkbox.Root 
            checked={seLleva}
            onCheckedChange={
              (check) => setSeLleva(Boolean(check.checked))
                            }
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>
              Se lleva
            </Checkbox.Label>
          </Checkbox.Root>

          <Checkbox.Root
            checked={seRecoge}
            onCheckedChange={
              (check) => setSeRecoge(Boolean(check.checked))
                            }
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>
              Se recoge
            </Checkbox.Label>
          </Checkbox.Root>
        </HStack>
      </Box>

      {/* Productos */}
      <Box mb={8}>
        <Heading size="lg" mb={4}>
          Productos
        </Heading>

        <Stack gap={4}>
    {detallesProducto.map((detalle, indice) => {
  const productoActual = productos.find(
    (producto) => producto.id === detalle.productoId
  )

  const precioConjunto = productoActual
    ? productoActual.precioBase * detalle.cantidad
    : 0

  return (
    <Box
      key={indice}
      borderWidth="1px"
      borderRadius="md"
      p={4}
    >
    <SimpleGrid
      columns={{ base: 1, md: 3 }}
      gap={4}
    >
      <Box>
        <Text mb={2} fontWeight="medium">
          Producto
        </Text>

        <ProductoSelect
          productos={productos}
          onProductoChange={(productoId) => {
            setDetallesProducto((detallesActuales) =>
              detallesActuales.map((detalleActual, indiceActual) =>
                indiceActual === indice
                  ? {
                      ...detalleActual,
                      productoId,
                    }
                  : detalleActual
              )
            )
          }}
        />
      </Box>

      <Box>
        <Text mb={2} fontWeight="medium">
          Cantidad
        </Text>

        <Input
          type="number"
          min={1}
          value={detalle.cantidad}
          onChange={(e) => {
            const cantidad = Number(e.target.value)

            setDetallesProducto((detallesActuales) =>
              detallesActuales.map((detalleActual, indiceActual) =>
                indiceActual === indice
                  ? {
                      ...detalleActual,
                      cantidad,
                    }
                  : detalleActual
              )
            )
          }}
        />
      </Box>

      <Box>
        <Text mb={2} fontWeight="medium">
          Precio conjunto
        </Text>

        <Input
          value={`$${precioConjunto.toLocaleString('es-CO')}`}
          readOnly
        />
      </Box>
      <Button
        alignSelf="flex-start"
        variant="outline"
        onClick={() => eliminarProducto(indice)}
      >
        Eliminar producto
      </Button>
    </SimpleGrid>
  </Box>
)})}

          <Button
            alignSelf="flex-start"
            variant="outline"
            onClick={agregarProducto}
            // disabled={detallesProducto.length >= productos.length}
          >
            + Agregar producto
          </Button>
        </Stack>
      </Box>

      {/* Resumen */}
      <Box mb={8}>
        <Heading size="lg" mb={4}>
          Resumen del alquiler
        </Heading>

        <Box
          borderWidth="1px"
          borderRadius="md"
          p={5}
        >
          <Stack gap={3}>
            <HStack justify="space-between">
              <Text>Productos</Text>
              <Text>${totalProductos.toLocaleString('es-CO')}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text>Entrega</Text>
              <Text>${costoEntrega.toLocaleString('es-CO')}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text>Recogida</Text>
              <Text>${costoRecogida.toLocaleString('es-CO')}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text fontWeight="bold">
                Precio calculado
              </Text>
              <Text fontWeight="bold">
                ${((totalProductos * tiempoAlquiler )+ costoEntrega + costoRecogida).toLocaleString('es-CO')}
              </Text>
            </HStack>

            <Box pt={3}>
              <Text mb={2} fontWeight="medium">
                Precio final del alquiler
              </Text>

              <Input
                type="number"
                min={1}
                placeholder="Precio final"
              />
            </Box>
          </Stack>
        </Box>
      </Box>

      {/* Acciones */}
      <HStack justify="flex-end" gap={3}>
        <Button variant="outline">
          Cancelar
        </Button>

        <Button>
          Crear alquiler
        </Button>
      </HStack>
    </Box>
  )
}