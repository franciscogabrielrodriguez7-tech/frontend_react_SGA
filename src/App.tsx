import "./App.css";
import { CrearAlquiler } from "./pages/CrearAlquiler/CrearAlquiler";
import { clientes } from "./data/Clientes";

function App() {
  return <CrearAlquiler clientes={clientes} />;
}

export default App;
