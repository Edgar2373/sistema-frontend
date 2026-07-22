function DashboardHeader({ periodo, fechaEspecifica, onPeriodoChange, onFechaChange }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
      <div>
        <h2 className="text-on-surface font-bold text-2xl sm:text-3xl">Dashboard General</h2>
        <p className="text-base text-on-surface-variant">LogiFlow Distribution - Panel de control de operaciones logisticas.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
        <label className="flex flex-col gap-1 text-sm font-medium text-on-surface-variant">
          Periodo
          <select
            value={periodo}
            onChange={(event) => onPeriodoChange(event.target.value)}
            className="min-w-44 bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="hoy">Hoy</option>
            <option value="semana">Esta semana</option>
            <option value="mes">Este mes</option>
            <option value="anio">Este ano</option>
            <option value="todos">Todos</option>
            <option value="fecha">Fecha especifica</option>
          </select>
        </label>
        {periodo === "fecha" && (
          <label className="flex flex-col gap-1 text-sm font-medium text-on-surface-variant">
            Fecha
            <input
              type="date"
              value={fechaEspecifica}
              onChange={(event) => onFechaChange(event.target.value)}
              className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
        )}
      </div>
    </div>
  );
}

export default DashboardHeader;
