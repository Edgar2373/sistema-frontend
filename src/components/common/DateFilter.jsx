import { useState } from "react";

const opciones = [
  { tipo: "hoy", label: "Hoy" },
  { tipo: "ayer", label: "Ayer" },
  { tipo: "semana", label: "Semana" },
  { tipo: "mes", label: "Mes" },
  { tipo: "anio", label: "Año" },
  { tipo: "todo", label: "Todo" },
];

export default function DateFilter({ filtro, onCambioFiltro }) {
  const [mostrarRango, setMostrarRango] = useState(false);
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const handleTipo = (tipo) => {
    if (tipo === "rango") {
      setMostrarRango(true);
      if (fechaInicio && fechaFin) {
        onCambioFiltro("rango", fechaInicio, fechaFin);
      }
    } else {
      setMostrarRango(false);
      onCambioFiltro(tipo);
    }
  };

  const handleRango = () => {
    if (fechaInicio && fechaFin) {
      onCambioFiltro("rango", fechaInicio, fechaFin);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <div className="flex flex-wrap gap-1.5">
        {opciones.map((op) => (
          <button
            key={op.tipo}
            onClick={() => handleTipo(op.tipo)}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              filtro.tipo === op.tipo && op.tipo !== "rango"
                ? "bg-primary text-on-primary"
                : "bg-surface-container-low border border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            {op.label}
          </button>
        ))}
        <button
          onClick={() => handleTipo("rango")}
          className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
            mostrarRango
              ? "bg-primary text-on-primary"
              : "bg-surface-container-low border border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          Rango
        </button>
      </div>

      {mostrarRango && (
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="border border-outline-variant rounded-lg px-3 py-1.5 text-xs sm:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <span className="text-on-surface-variant text-sm">a</span>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="border border-outline-variant rounded-lg px-3 py-1.5 text-xs sm:text-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <button
            onClick={handleRango}
            disabled={!fechaInicio || !fechaFin}
            className="bg-primary text-on-primary px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            Aplicar
          </button>
        </div>
      )}
    </div>
  );
}
