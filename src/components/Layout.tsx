import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* MENU LATERAL */}
      <aside
        style={{
          width: "220px",
          backgroundColor: "#1e293b",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>AGROGEST GESTÃO FINANCEIRA</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          
          <Link
            to="/"
            style={{
              color: location.pathname === "/" ? "#38bdf8" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Dashboard
          </Link>

          <Link
            to="/unidades"
            style={{
              color: location.pathname === "/unidades" ? "#38bdf8" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            UnidadeNegocio
          </Link>

          <Link
            to="/agenda"
            style={{
              color: location.pathname === "/agenda" ? "#38bdf8" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Agenda
          </Link>

        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main
        style={{
          flex: 1,
          padding: "40px",
          backgroundColor: "#f1f5f9",
        }}
      >
        {children}
      </main>
    </div>
  );
}