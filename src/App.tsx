import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import UnidadeNegocio from "./pages/UnidadeNegocio";
import Agenda from "./pages/Agenda";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/unidades" element={<UnidadeNegocio />} />
        <Route path="/agenda" element={<Agenda />} />
      </Routes>
    </Layout>
  );
}