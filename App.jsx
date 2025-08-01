
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { saveAs } from "file-saver";

const supabaseUrl = "https://hyocaphdkssrbcedpthb.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5b2NhcGhka3NzcmJjZWRwdGhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNTU4MDksImV4cCI6MjA2OTYzMTgwOX0.LQhnRYd1bRK0Qr4_PHeT0FtxOdx-MO4S7PJC4rH3a4w";
const supabase = createClient(supabaseUrl, supabaseKey);

export default function App() {
  const [tramites, setTramites] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase.from("tramites").select("*").limit(1000);
      if (error) console.error("Error cargando datos:", error);
      else setTramites(data);
    };
    fetchData();
  }, []);

  const resultadosFiltrados = tramites.filter(t =>
    t.institucion?.toLowerCase().includes(busqueda.toLowerCase()) ||
    t.scafid?.toString().includes(busqueda) ||
    t.estado_tramite?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const exportToCSV = () => {
    const headers = ["SCAFID", "Institución", "Documento", "Monto", "Estado"];
    const rows = resultadosFiltrados.map(t => [
      t.scafid,
      t.institucion,
      t.tipo_documento,
      t.monto,
      t.estado_tramite
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "tramites.csv");
  };

  return (
    <div>
      <h1>Visualizador de Trámites</h1>
      <input
        type="text"
        placeholder="Buscar por institución, SCAFID o estado"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <button onClick={exportToCSV}>Descargar CSV</button>
      <table>
        <thead>
          <tr>
            <th>SCAFID</th>
            <th>Institución</th>
            <th>Documento</th>
            <th>Monto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {resultadosFiltrados.map((t) => (
            <tr key={t.id}>
              <td>{t.scafid}</td>
              <td>{t.institucion}</td>
              <td>{t.tipo_documento}</td>
              <td>{t.monto}</td>
              <td>{t.estado_tramite}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
