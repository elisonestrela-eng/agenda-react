import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UnidadeNegocio from "./pages/UnidadeNegocio";
import Agenda from "./pages/Agenda";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/unidades" element={<UnidadeNegocio />} />
      <Route path="/agenda" element={<Agenda />} />
    </Routes>
  );
}

export default App;