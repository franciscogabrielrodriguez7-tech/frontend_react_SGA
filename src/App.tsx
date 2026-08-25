import { useState } from "react";
import "./App.css";
import { CrearAlquiler } from "./pages/CrearAlquiler/CrearAlquiler";
import { ListaAlquileres } from "./pages/ListaAlquileres/ListaAlquileres";
import { clientes } from "./data/Clientes";

type Vista = "lista" | "crear";

function App() {
  const [vista, setVista] = useState<Vista>("lista");

  return (
    <>
      <nav className="app-nav">
        <div className="app-nav__inner">
          <span className="app-nav__brand">SGA</span>

          <div className="app-nav__links">
            <button
              type="button"
              className={`app-nav__link ${vista === "lista" ? "is-active" : ""}`}
              onClick={() => setVista("lista")}
            >
              Alquileres
            </button>
            <button
              type="button"
              className={`app-nav__link ${vista === "crear" ? "is-active" : ""}`}
              onClick={() => setVista("crear")}
            >
              Nuevo alquiler
            </button>
          </div>
        </div>
      </nav>

      {vista === "lista" ? (
        <ListaAlquileres />
      ) : (
        <CrearAlquiler clientes={clientes} />
      )}
    </>
  );
}

export default App;
