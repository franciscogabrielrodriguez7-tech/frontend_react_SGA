import type { Cliente } from "../../interfaces/Cliente";

interface DatosClienteProps {
  datosCliente: Cliente;
  setDatosCliente: React.Dispatch<React.SetStateAction<Cliente>>;

  tipoDocumentoRef: React.RefObject<HTMLSelectElement>;
  nombresRef: React.RefObject<HTMLInputElement>;
  apellidosRef: React.RefObject<HTMLInputElement>;
  telefonoRef: React.RefObject<HTMLInputElement>;
  direccionRef: React.RefObject<HTMLInputElement>;

  buscarClientePorDocumento: (documento: string) => void;
  setEstadoCliente: React.Dispatch<
    React.SetStateAction<"sin-verificar" | "encontrado" | "no-encontrado">
  >;
}

export function DatosCliente({
  datosCliente,
  setDatosCliente,
  tipoDocumentoRef,
  nombresRef,
  apellidosRef,
  telefonoRef,
  direccionRef,
  buscarClientePorDocumento,
  setEstadoCliente,
}: DatosClienteProps) {
  return (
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
                  tipo_documento:
                    e.target.value as Cliente["tipo_documento"],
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
  );
}