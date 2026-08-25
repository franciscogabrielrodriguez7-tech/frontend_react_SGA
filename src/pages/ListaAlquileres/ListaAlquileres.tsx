import { useEffect, useState } from "react";

import { alquileresIniciales } from "../../data/alquileres";
import type { Alquiler, EstadoAlquiler } from "../../interfaces/Alquiler";

import "./ListaAlquileres.css";

// ----------------------------------------------------------------------------
// Configuración de estados: etiqueta legible + días de "advertencia" antes
// de fechaFin en los que un alquiler activo debe verse en amarillo.
// ----------------------------------------------------------------------------
const DIAS_ADVERTENCIA = 2;

const ESTADO_LABEL: Record<EstadoAlquiler, string> = {
  pendiente: "Pendiente",
  activo: "Activo",
  vencido: "Vencido",
  recogido: "Recogido",
  cancelado: "Cancelado",
};

type FiltroEstado = "todos" | "activos" | "vencidos" | "finalizados";

const FILTROS: { valor: FiltroEstado; etiqueta: string }[] = [
  { valor: "todos", etiqueta: "Todos" },
  { valor: "activos", etiqueta: "Activos" },
  { valor: "vencidos", etiqueta: "Vencidos" },
  { valor: "finalizados", etiqueta: "Finalizados/Recogidos" },
];

// ----------------------------------------------------------------------------
// Helpers de fecha
// ----------------------------------------------------------------------------

/** Días que faltan para fechaFin (negativo si ya pasó). */
function diasParaVencer(fechaFin: string): number {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fin = new Date(`${fechaFin}T00:00:00`);
  fin.setHours(0, 0, 0, 0);

  const diffMs = fin.getTime() - hoy.getTime();

  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

function formatearFecha(fechaIso: string): string {
  const fecha = new Date(`${fechaIso}T00:00:00`);

  return fecha.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Clase de color del badge según el estado (y si está por vencer). */
function claseBadge(alquiler: Alquiler): string {
  if (alquiler.estado === "activo" && diasParaVencer(alquiler.fechaFin) <= DIAS_ADVERTENCIA) {
    return "badge badge--advertencia";
  }

  return `badge badge--${alquiler.estado}`;
}

function estaFinalizado(estado: EstadoAlquiler): boolean {
  return estado === "recogido" || estado === "cancelado";
}

// ============================================================================
// Componente
// ============================================================================
export function ListaAlquileres() {
  const [alquileres, setAlquileres] = useState<Alquiler[]>(alquileresIniciales);
  const [filtro, setFiltro] = useState<FiltroEstado>("todos");

  const [idSeleccionado, setIdSeleccionado] = useState<number | null>(null);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [borrador, setBorrador] = useState<Alquiler | null>(null);

  const alquilerSeleccionado =
    alquileres.find((alquiler) => alquiler.id === idSeleccionado) ?? null;

  // Cerrar el modal con la tecla Escape
  useEffect(() => {
    if (idSeleccionado === null) return;

    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cerrarModal();
      }
    };

    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idSeleccionado]);

  // --- Filtrado ---
  const alquileresFiltrados = alquileres.filter((alquiler) => {
    switch (filtro) {
      case "activos":
        return alquiler.estado === "activo";
      case "vencidos":
        return alquiler.estado === "vencido";
      case "finalizados":
        return estaFinalizado(alquiler.estado);
      default:
        return true;
    }
  });

  // --- Orden: primero los más próximos a vencer; al final, los finalizados ---
  const alquileresOrdenados = [...alquileresFiltrados].sort((a, b) => {
    const aFinalizado = estaFinalizado(a.estado);
    const bFinalizado = estaFinalizado(b.estado);

    if (aFinalizado !== bFinalizado) {
      return aFinalizado ? 1 : -1;
    }

    return diasParaVencer(a.fechaFin) - diasParaVencer(b.fechaFin);
  });

  // --- Acciones sobre el modal ---
  function abrirModal(id: number) {
    setIdSeleccionado(id);
    setModoEdicion(false);
    setBorrador(null);
  }

  function cerrarModal() {
    setIdSeleccionado(null);
    setModoEdicion(false);
    setBorrador(null);
  }

  function iniciarEdicion() {
    if (!alquilerSeleccionado) return;

    setBorrador({ ...alquilerSeleccionado });
    setModoEdicion(true);
  }

  function cancelarEdicion() {
    setBorrador(null);
    setModoEdicion(false);
  }

  function guardarEdicion() {
    if (!borrador) return;

    if (!borrador.nombreCliente.trim() || !borrador.telefono.trim()) {
      alert("El nombre del cliente y el teléfono son obligatorios.");
      return;
    }

    if (borrador.fechaFin < borrador.fechaInicio) {
      alert("La fecha de fin no puede ser anterior a la fecha de inicio.");
      return;
    }

    setAlquileres((actuales) =>
      actuales.map((alquiler) =>
        alquiler.id === borrador.id ? { ...borrador } : alquiler,
      ),
    );

    setModoEdicion(false);
    setBorrador(null);
  }

  function cambiarEstado(id: number, nuevoEstado: EstadoAlquiler) {
    setAlquileres((actuales) =>
      actuales.map((alquiler) =>
        alquiler.id === id ? { ...alquiler, estado: nuevoEstado } : alquiler,
      ),
    );
  }

  function cancelarAlquiler(id: number) {
    const confirmado = confirm(
      "¿Cancelar este alquiler? El registro se mantendrá en el historial con estado \"Cancelado\".",
    );

    if (!confirmado) return;

    cambiarEstado(id, "cancelado");
  }

  function eliminarAlquiler(id: number) {
    const confirmado = confirm(
      "Esta acción borrará el alquiler por completo y no se puede deshacer. ¿Continuar?",
    );

    if (!confirmado) return;

    setAlquileres((actuales) => actuales.filter((alquiler) => alquiler.id !== id));
    cerrarModal();
  }

  return (
    <div className="page-container">
      {/* Encabezado */}
      <div className="stack stack--gap-2 mb-8">
        <h1 className="heading-2xl">Alquileres</h1>
        <p className="text-muted">
          Consulta rápida del estado de los andamios entregados y por entregar.
        </p>
      </div>

      {/* Filtros */}
      <div className="la-filtros" role="tablist" aria-label="Filtrar alquileres por estado">
        {FILTROS.map((opcion) => (
          <button
            key={opcion.valor}
            type="button"
            role="tab"
            aria-selected={filtro === opcion.valor}
            className={`la-filtro ${filtro === opcion.valor ? "is-active" : ""}`}
            onClick={() => setFiltro(opcion.valor)}
          >
            {opcion.etiqueta}
          </button>
        ))}
      </div>

      {/* Lista de tarjetas */}
      {alquileresOrdenados.length === 0 ? (
        <p className="text-muted la-vacio">No hay alquileres para este filtro.</p>
      ) : (
        <div className="la-grid">
          {alquileresOrdenados.map((alquiler) => {
            const dias = diasParaVencer(alquiler.fechaFin);
            const finalizado = estaFinalizado(alquiler.estado);

            return (
              <button
                key={alquiler.id}
                type="button"
                className="la-card"
                onClick={() => abrirModal(alquiler.id)}
              >
                <div className="la-card__header">
                  <span className="la-card__nombre">{alquiler.nombreCliente}</span>
                  <span className={claseBadge(alquiler)}>
                    {ESTADO_LABEL[alquiler.estado]}
                  </span>
                </div>

                <div className="la-card__detalle">
                  <span>{alquiler.barrio}</span>
                  <span>{alquiler.telefono}</span>
                </div>

                <div className="la-card__footer">
                  {!finalizado ? (
                    <span className={dias < 0 ? "text-danger" : "text-muted"}>
                      {dias < 0
                        ? `Venció hace ${Math.abs(dias)} día(s)`
                        : dias === 0
                          ? "Vence hoy"
                          : `Vence en ${dias} día(s)`}
                    </span>
                  ) : (
                    <span className="text-muted">Hasta {formatearFecha(alquiler.fechaFin)}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modal de detalle */}
      {alquilerSeleccionado && (
        <div className="la-modal-overlay" onClick={cerrarModal}>
          <div
            className="la-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Detalle del alquiler de ${alquilerSeleccionado.nombreCliente}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="la-modal__header">
              <h2 className="heading-lg">Detalle del alquiler</h2>
              <button
                type="button"
                className="la-modal__cerrar"
                aria-label="Cerrar"
                onClick={cerrarModal}
              >
                ✕
              </button>
            </div>

            {!modoEdicion ? (
              <>
                <div className="la-modal__body">
                  <div className="la-modal__fila">
                    <span className="field-label">Cliente</span>
                    <span>{alquilerSeleccionado.nombreCliente}</span>
                  </div>

                  <div className="la-modal__fila">
                    <span className="field-label">Barrio</span>
                    <span>{alquilerSeleccionado.barrio}</span>
                  </div>

                  <div className="la-modal__fila">
                    <span className="field-label">Teléfono</span>
                    <span>{alquilerSeleccionado.telefono}</span>
                  </div>

                  <div className="la-modal__fila">
                    <span className="field-label">Fecha de inicio</span>
                    <span>{formatearFecha(alquilerSeleccionado.fechaInicio)}</span>
                  </div>

                  <div className="la-modal__fila">
                    <span className="field-label">Fecha de fin</span>
                    <span>{formatearFecha(alquilerSeleccionado.fechaFin)}</span>
                  </div>

                  <div className="la-modal__fila">
                    <span className="field-label">Estado actual</span>
                    <span className={claseBadge(alquilerSeleccionado)}>
                      {ESTADO_LABEL[alquilerSeleccionado.estado]}
                    </span>
                  </div>

                  <div className="field la-modal__cambiar-estado">
                    <span className="field-label">Cambiar estado</span>
                    <select
                      value={alquilerSeleccionado.estado}
                      onChange={(e) =>
                        cambiarEstado(
                          alquilerSeleccionado.id,
                          e.target.value as EstadoAlquiler,
                        )
                      }
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="activo">Activo</option>
                      <option value="vencido">Vencido</option>
                      <option value="recogido">Recogido</option>
                      <option value="cancelado">Cancelado</option>
                    </select>
                  </div>
                </div>

                <div className="la-modal__acciones">
                  <button type="button" className="btn btn-outline" onClick={iniciarEdicion}>
                    Editar
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => cancelarAlquiler(alquilerSeleccionado.id)}
                    disabled={alquilerSeleccionado.estado === "cancelado"}
                  >
                    Cancelar alquiler
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => eliminarAlquiler(alquilerSeleccionado.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </>
            ) : (
              borrador && (
                <>
                  <div className="la-modal__body">
                    <div className="field">
                      <span className="field-label">Cliente</span>
                      <input
                        className="input"
                        value={borrador.nombreCliente}
                        onChange={(e) =>
                          setBorrador({ ...borrador, nombreCliente: e.target.value })
                        }
                      />
                    </div>

                    <div className="field">
                      <span className="field-label">Barrio</span>
                      <input
                        className="input"
                        value={borrador.barrio}
                        onChange={(e) =>
                          setBorrador({ ...borrador, barrio: e.target.value })
                        }
                      />
                    </div>

                    <div className="field">
                      <span className="field-label">Teléfono</span>
                      <input
                        className="input"
                        value={borrador.telefono}
                        onChange={(e) =>
                          setBorrador({ ...borrador, telefono: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2">
                      <div className="field">
                        <span className="field-label">Fecha de inicio</span>
                        <input
                          className="input"
                          type="date"
                          value={borrador.fechaInicio}
                          onChange={(e) =>
                            setBorrador({ ...borrador, fechaInicio: e.target.value })
                          }
                        />
                      </div>

                      <div className="field">
                        <span className="field-label">Fecha de fin</span>
                        <input
                          className="input"
                          type="date"
                          value={borrador.fechaFin}
                          onChange={(e) =>
                            setBorrador({ ...borrador, fechaFin: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="la-modal__acciones">
                    <button type="button" className="btn btn-outline" onClick={cancelarEdicion}>
                      Cancelar
                    </button>

                    <button type="button" className="btn btn-primary" onClick={guardarEdicion}>
                      Guardar cambios
                    </button>
                  </div>
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
