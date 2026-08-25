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
} from "@chakra-ui/react";

import { useEffect, useRef, useState } from "react";

import { ProductoSelect } from "../../components/productos/ProductoSelect";
import { InputMoneda } from "../../components/inputs/InputMoneda";

import { productos } from "../../data/productos";

import type { DetalleProducto } from "../../interfaces/DetalleProducto";
import type { PrecioFinal } from "../../interfaces/PrecioFinal";
import type { Cliente } from "../../interfaces/Cliente";

import { validarAlquiler } from '../../utils/validacionesAlquiler'

interface CrearAlquilerProps {
  clientes: Cliente[];
}

export function CrearAlquiler({ clientes }: CrearAlquilerProps) {
  const [detallesProducto, setDetallesProducto] = useState<DetalleProducto[]>([
    {
      productoId: null,
      cantidad: 1,
    },
  ]);
  // al clickear Enter envíe al siguiente campo
  const tipoDocumentoRef = useRef<HTMLSelectElement>(null);
  const nombresRef = useRef<HTMLInputElement>(null);
  const apellidosRef = useRef<HTMLInputElement>(null);
  const telefonoRef = useRef<HTMLInputElement>(null);
  const direccionRef = useRef<HTMLInputElement>(null);
  const barrioRef = useRef<HTMLInputElement>(null);
  const fechaInicioRef = useRef<HTMLInputElement>(null);
  const tiempoAlquilerRef = useRef<HTMLInputElement>(null);
  const depositoRef = useRef<HTMLInputElement>(null);

  const [seLleva, setSeLleva] = useState<boolean>(false);
  const [seRecoge, setSeRecoge] = useState<boolean>(false);
  const [tiempoAlquiler, setTiempoAlquiler] = useState<number>(1);
  const [deposito, setDeposito] = useState<number>(0);

  const [precioFinal, setPrecioFinal] = useState<PrecioFinal>({
    valor: 0,
  });
  //estados para cliente
  const [clienteSeleccionado, setClienteSeleccionado] =
    useState<Cliente | null>(null);

  const [datosCliente, setDatosCliente] = useState<Cliente>({
    id_usuario: "",
    tipo_documento: "CC",
    nombres_usuario: "",
    apellidos_usuario: "",
    telefono_usuario: "",
  });
  const buscarClientePorDocumento = (documento: string) => {
    const clienteEncontrado = clientes.find(
      (cliente) => cliente.id_usuario === documento,
    );

    if (clienteEncontrado) {
      setClienteSeleccionado(clienteEncontrado);
      setDatosCliente(clienteEncontrado);
      setEstadoCliente("encontrado");
    } else {
      setClienteSeleccionado(null);
      setEstadoCliente("no-encontrado");
      setDatosCliente((datosActuales) => ({
        ...datosActuales,
        id_usuario: documento,
        nombres_usuario: "",
        apellidos_usuario: "",
        telefono_usuario: "",
      }));
    }
  };
  const [estadoCliente, setEstadoCliente] = useState<
    "sin-verificar" | "encontrado" | "no-encontrado"
  >("sin-verificar");

  const costoEntrega = seLleva ? 15000 : 0;
  const costoRecogida = seRecoge ? 15000 : 0;

  const totalProductos = detallesProducto.reduce((total, detalle) => {
    const productoActual = productos.find(
      (producto) => producto.id === detalle.productoId,
    );

    const precioConjunto = productoActual
      ? productoActual.precioBase * detalle.cantidad
      : 0;

    return total + precioConjunto;
  }, 0);

  const precioCalculado =
    totalProductos * tiempoAlquiler + costoEntrega + costoRecogida + deposito;

  // Agregar una fila de producto
  const agregarProducto = () => {
    if (detallesProducto.length >= productos.length) {
      return alert(
        "No se pueden agregar más productos. Todos los productos ya han sido seleccionados.",
      );
    }

    setDetallesProducto((detallesActuales) => [
      ...detallesActuales,
      {
        productoId: null,
        cantidad: 1,
      },
    ]);
  };

  // Eliminar una fila de producto
  const eliminarProducto = (indiceAEliminar: number) => {
    if (detallesProducto.length === 1) {
      return alert("Debe haber al menos un producto en el alquiler.");
    }

    setDetallesProducto((detallesActuales) =>
      detallesActuales.filter((_, indice) => indice !== indiceAEliminar),
    );
  };
// valida la creacion del alquiler
  const crearAlquiler = () => {
  const error = validarAlquiler({
    cliente: datosCliente,
    detallesProducto,
    tiempoAlquiler,
    deposito,
  })

  if (error) {
    return alert(error)
  }

  console.log('Alquiler listo para crear:', {
    cliente: datosCliente,
    productos: detallesProducto,
    tiempoAlquiler,
    deposito,
    seLleva,
    seRecoge,
    precioCalculado,
    precioFinal: precioFinal.valor,
  })
}

  // Actualizar el precio final, modificado manualmente o no
  useEffect(() => {
    setPrecioFinal({
      valor: precioCalculado,
    });
  }, [precioCalculado]);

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
      </Box>

      {/* Vista previa del cliente seleccionado */}
      {/* Datos del cliente */}
      <Box borderWidth="1px" borderRadius="md" p={4}>
        <Stack gap={4}>
          <Text fontWeight="bold">Datos del cliente</Text>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            {/* Tipo de documento */}
            <Box>
              <Text mb={2} fontWeight="medium">
                Tipo de documento
              </Text>

              <select
                ref={tipoDocumentoRef}
                value={datosCliente.tipo_documento}
                onChange={(e) =>
                  setDatosCliente((datosActuales) => ({
                    ...datosActuales,
                    tipo_documento: e.target.value as Cliente["tipo_documento"],
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    nombresRef.current?.focus();
                  }
                }}
              >
                <option value="CC">CC</option>
                <option value="CE">CE</option>
                <option value="NIT">NIT</option>
                <option value="PPT">PPT</option>
              </select>
            </Box>

            {/* Número de documento */}
            <Box>
              <Text mb={2} fontWeight="medium">
                Número de documento
              </Text>

              <Input
                value={datosCliente.id_usuario}
                onChange={(e) => {
                  const documento = e.target.value;

                  setDatosCliente({
                    id_usuario: documento,
                    tipo_documento: "CC",
                    nombres_usuario: "",
                    apellidos_usuario: "",
                    telefono_usuario: "",
                  });

                  setClienteSeleccionado(null);
                  setEstadoCliente("sin-verificar");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    buscarClientePorDocumento(datosCliente.id_usuario);
                  }
                }}
              />
            </Box>

            {/* Nombres */}
            <Box>
              <Text mb={2} fontWeight="medium">
                Nombres
              </Text>

              <Input
                ref={nombresRef}
                value={datosCliente.nombres_usuario}
                placeholder="Nombres del cliente"
                onChange={(e) =>
                  setDatosCliente((datosActuales) => ({
                    ...datosActuales,
                    nombres_usuario: e.target.value,
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    apellidosRef.current?.focus();
                  }
                }}
              />
            </Box>

            {/* Apellidos */}
            <Box>
              <Text mb={2} fontWeight="medium">
                Apellidos
              </Text>

              <Input
                ref={apellidosRef}
                value={datosCliente.apellidos_usuario}
                placeholder="Apellidos del cliente"
                onChange={(e) =>
                  setDatosCliente((datosActuales) => ({
                    ...datosActuales,
                    apellidos_usuario: e.target.value,
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    telefonoRef.current?.focus();
                  }
                }}
              />
            </Box>

            {/* Teléfono */}
            <Box>
              <Text mb={2} fontWeight="medium">
                Teléfono
              </Text>

              <Input
                ref={telefonoRef}
                value={datosCliente.telefono_usuario}
                placeholder="Teléfono del cliente"
                onChange={(e) =>
                  setDatosCliente((datosActuales) => ({
                    ...datosActuales,
                    telefono_usuario: e.target.value,
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    direccionRef.current?.focus();
                  }
                }}
              />
            </Box>
          </SimpleGrid>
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
              <Input 
                ref={direccionRef}
                placeholder="Dirección donde se realizará el alquiler"
                onKeyDown={(e) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    barrioRef.current?.focus()
  }
}}
                />
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">
                Barrio
              </Text>
              <Input 
                ref={barrioRef}
                placeholder="Barrio"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    fechaInicioRef.current?.focus();
                  }
                }}
              />
            </Box>
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            <Box>
              <Text mb={2} fontWeight="medium">
                Fecha de inicio
              </Text>
              <Input type="date" 
              ref={fechaInicioRef}
onKeyDown={(e) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    tiempoAlquilerRef.current?.focus()
  }
}}/>
            </Box>

            <Box>
              <Text mb={2} fontWeight="medium">
                Tiempo de alquiler(en semanas)
              </Text>
              <Input
                ref={tiempoAlquilerRef}
                type="number"
                min={1}
                placeholder="Cantidad de semanas"
                onFocus={(e)=>(e.target.select())}
                value={tiempoAlquiler}
                onChange={(e) =>
                  setTiempoAlquiler(parseInt(e.target.value))
                }
onKeyDown={(e) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    depositoRef.current?.focus()
  }
}}
              />

              <Box>
                <Text mb={2} fontWeight="medium">
                  Depósito
                </Text>

                <InputMoneda 
                ref={depositoRef}
                value={deposito}
                onChange={setDeposito} 
                />
              </Box>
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
            onCheckedChange={(check) => setSeLleva(Boolean(check.checked))}
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>Se lleva</Checkbox.Label>
          </Checkbox.Root>

          <Checkbox.Root
            checked={seRecoge}
            onCheckedChange={(check) => setSeRecoge(Boolean(check.checked))}
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label>Se recoge</Checkbox.Label>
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
              (producto) => producto.id === detalle.productoId,
            );

            const precioConjunto = productoActual
              ? productoActual.precioBase * detalle.cantidad
              : 0;

            return (
              <Box key={indice} borderWidth="1px" borderRadius="md" p={4}>
                <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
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
                              : detalleActual,
                          ),
                        );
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
                        const cantidad = Number(e.target.value);

                        setDetallesProducto((detallesActuales) =>
                          detallesActuales.map((detalleActual, indiceActual) =>
                            indiceActual === indice
                              ? {
                                  ...detalleActual,
                                  cantidad,
                                }
                              : detalleActual,
                          ),
                        );
                      }}
                    />
                  </Box>

                  <Box>
                    <Text mb={2} fontWeight="medium">
                      Precio conjunto
                    </Text>

                    <Input
                      value={`$${precioConjunto.toLocaleString("es-CO")}`}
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
            );
          })}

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

        <Box borderWidth="1px" borderRadius="md" p={5}>
          <Stack gap={3}>
            <HStack justify="space-between">
              <Text>Productos</Text>
              <Text>${totalProductos.toLocaleString("es-CO")}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text>Entrega</Text>
              <Text>${costoEntrega.toLocaleString("es-CO")}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text>Recogida</Text>
              <Text>${costoRecogida.toLocaleString("es-CO")}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text>Depósito</Text>
              <Text>${deposito.toLocaleString("es-CO")}</Text>
            </HStack>

            <HStack justify="space-between">
              <Text fontWeight="bold">Precio calculado</Text>
              <Text fontWeight="bold">
                ${precioCalculado.toLocaleString("es-CO")}
              </Text>
            </HStack>

            <Box pt={3}>
              <Text mb={2} fontWeight="medium">
                Precio final del alquiler
              </Text>

              <InputMoneda
                value={precioFinal.valor}
                onChange={(nuevoPrecio) => {
                  setPrecioFinal({
                    valor: nuevoPrecio,
                  });
                }}
              />
            </Box>
          </Stack>
        </Box>
      </Box>

      {/* Acciones */}
      <HStack justify="flex-end" gap={3}>
        <Button variant="outline">Cancelar</Button>

        <Button
          onClick={crearAlquiler}
        >
          Crear alquiler
        </Button>
      </HStack>
    </Box>
  );
}
