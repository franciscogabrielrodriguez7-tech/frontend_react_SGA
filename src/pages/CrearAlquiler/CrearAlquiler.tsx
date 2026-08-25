import { useEffect, useRef, useState } from "react";

import { ProductoSelect } from "../../components/productos/ProductoSelect";
import { InputMoneda } from "../../components/inputs/InputMoneda";

import { productos } from "../../data/productos";

import type { DetalleProducto } from "../../interfaces/DetalleProducto";
import type { PrecioFinal } from "../../interfaces/PrecioFinal";
import type { Cliente } from "../../interfaces/Cliente";

import { validarAlquiler } from "../../utils/validacionesAlquiler";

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
    });

    if (error) {
      return alert(error);
    }

    console.log("Alquiler listo para crear:", {
      cliente: datosCliente,
      productos: detallesProducto,
      tiempoAlquiler,
      deposito,
      seLleva,
      seRecoge,
      precioCalculado,
      precioFinal: precioFinal.valor,
    });
  };

  // Actualizar el precio final, modificado manualmente o no
  useEffect(() => {
    setPrecioFinal({
      valor: precioCalculado,
    });
  }, [precioCalculado]);

  return (
    <div className="page-container">
      {/* Encabezado */}
      <div className="stack stack--gap-2 mb-8">
        <h1 className="heading-2xl ">Crear alquiler</h1>
      </div>

      {/* Vista previa del cliente seleccionado */}
      {/* Datos del cliente */}
      
      <div className="card mb-4">
        <div className="stack stack--gap-4">
          <p className="text-bold heading-lg">Datos del cliente</p>

          <div className="grid grid-cols-2">
            {/* Tipo de documento */}
            <div className="field">
              <p className="field-label">Tipo de documento</p>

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
            </div>

            {/* Número de documento */}
            <div className="field">
              <p className="field-label">Número de documento</p>

              <input
                className="input"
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
            </div>

            {/* Nombres */}
            <div className="field">
              <p className="field-label">Nombres</p>

              <input
                className="input"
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
            </div>

            {/* Apellidos */}
            <div className="field">
              <p className="field-label">Apellidos</p>

              <input
                className="input"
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
            </div>

            {/* Teléfono */}
            <div className="field">
              <p className="field-label">Teléfono</p>

              <input
                className="input"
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
            </div>
          </div>
        </div>
      </div>
      
      {/* Datos del alquiler */}
      <div className="card mb-4">
        <h2 className="heading-lg mb-4">Datos del alquiler</h2>

        <div className="stack stack--gap-4">
          <div className="grid grid-cols-2">
            <div className="field">
              <p className="field-label">Dirección</p>
              <input
                className="input"
                ref={direccionRef}
                placeholder="Dirección donde se realizará el alquiler"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    barrioRef.current?.focus();
                  }
                }}
              />
            </div>

            <div className="field">
              <p className="field-label">Barrio</p>
              <input
                className="input"
                ref={barrioRef}
                placeholder="Barrio"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    fechaInicioRef.current?.focus();
                  }
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="field">
              <p className="field-label">Fecha de inicio</p>
              <input
                className="input"
                type="date"
                ref={fechaInicioRef}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    tiempoAlquilerRef.current?.focus();
                  }
                }}
              />
            </div>

            <div>
              <div className="field">
                <p className="field-label">Tiempo de alquiler(en semanas)</p>
                <input
                  className="input"
                  ref={tiempoAlquilerRef}
                  type="number"
                  min={1}
                  placeholder="Cantidad de semanas"
                  onFocus={(e) => e.target.select()}
                  value={tiempoAlquiler}
                  onChange={(e) => setTiempoAlquiler(parseInt(e.target.value))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      depositoRef.current?.focus();
                    }
                  }}
                />
              </div>

              <div className="field">
                <p className="field-label">Depósito</p>

                <InputMoneda
                  ref={depositoRef}
                  value={deposito}
                  onChange={setDeposito}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Logística */}
      <div className="mb-8">
        <h2 className="heading-lg mb-4">Logística</h2>

        <div className="hstack hstack--gap-8">
          <label className="checkbox">
            <input
              className="checkbox-input"
              type="checkbox"
              checked={seLleva}
              onChange={(e) => setSeLleva(e.target.checked)}
            />
            <span className="checkbox-label">Se lleva</span>
          </label>

          <label className="checkbox">
            <input
              className="checkbox-input"
              type="checkbox"
              checked={seRecoge}
              onChange={(e) => setSeRecoge(e.target.checked)}
            />
            <span className="checkbox-label">Se recoge</span>
          </label>
        </div>
      </div>

      {/* Productos */}
      <div className="mb-8">
        <h2 className="heading-lg mb-4">Productos</h2>

        <div className="stack stack--gap-4">
          {detallesProducto.map((detalle, indice) => {
            const productoActual = productos.find(
              (producto) => producto.id === detalle.productoId,
            );

            const precioConjunto = productoActual
              ? productoActual.precioBase * detalle.cantidad
              : 0;

            return (
              <div key={indice} className="card">
                <div className="grid grid-cols-3 grid-align-start">
                  <div className="field">
                    <p className="field-label">Producto</p>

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
                  </div>

                  <div className="field">
                    <p className="field-label">Cantidad</p>

                    <input
                      className="input"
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
                  </div>

                  <div className="field">
                    <p className="field-label">Precio conjunto</p>

                    <input
                      className="input"
                      value={`$${precioConjunto.toLocaleString("es-CO")}`}
                      readOnly
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn btn-outline btn-align-start"
                      onClick={() => eliminarProducto(indice)}
                    >
                      Eliminar producto
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={agregarProducto}
            >
              + Agregar producto
            </button>
          </div>
        </div>
      </div>

      {/* Resumen */}
      <div className="mb-8">
        <h2 className="heading-lg mb-4">Resumen del alquiler</h2>

        <div className="card card--padded">
          <div className="stack stack--gap-3">
            <div className="row-between">
              <span>Productos</span>
              <span>${totalProductos.toLocaleString("es-CO")}</span>
            </div>

            <div className="row-between">
              <span>Entrega</span>
              <span>${costoEntrega.toLocaleString("es-CO")}</span>
            </div>

            <div className="row-between">
              <span>Recogida</span>
              <span>${costoRecogida.toLocaleString("es-CO")}</span>
            </div>

            <div className="row-between">
              <span>Depósito</span>
              <span>${deposito.toLocaleString("es-CO")}</span>
            </div>

            <div className="row-between text-bold">
              <span>Precio calculado</span>
              <span>${precioCalculado.toLocaleString("es-CO")}</span>
            </div>

            <div className="pt-3">
              <p className="field-label">Precio final del alquiler</p>

              <InputMoneda
                value={precioFinal.valor}
                onChange={(nuevoPrecio) => {
                  setPrecioFinal({
                    valor: nuevoPrecio,
                  });
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="actions">
        <button type="button" className="btn btn-outline">
          Cancelar
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={crearAlquiler}
        >
          Crear alquiler
        </button>
      </div>
    </div>
  );
}
