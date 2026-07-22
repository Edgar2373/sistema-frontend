import { useMemo } from "react";

function crearFechaLocal(fecha) {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

function aFechaISO(fecha) {
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
}

function formatearMes(fecha) {
  const [anio, mes] = fecha.split("-").map(Number);
  return new Date(anio, mes - 1, 1).toLocaleDateString("es-PE", { month: "short", year: "2-digit" });
}

function OrdersByDayChart({ pedidos, fechaInicio, fechaFin, agrupacion = "dia" }) {
  const datos = useMemo(() => {
    const conteo = {};

    if (!fechaInicio || !fechaFin) {
      pedidos.forEach((pedido) => {
        const clave = pedido.fechaRegistro?.slice(0, 7);
        if (clave) conteo[clave] = (conteo[clave] || 0) + 1;
      });
      return Object.entries(conteo).sort(([a], [b]) => a.localeCompare(b)).map(([fecha, cantidad]) => ({ fecha, cantidad, etiqueta: formatearMes(fecha) }));
    }

    const inicio = crearFechaLocal(fechaInicio);
    const fin = crearFechaLocal(fechaFin);
    if (agrupacion === "mes") {
      for (let fecha = new Date(inicio); fecha <= fin; fecha.setMonth(fecha.getMonth() + 1)) {
        conteo[`${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}`] = 0;
      }
      pedidos.forEach((pedido) => {
        const clave = pedido.fechaRegistro?.slice(0, 7);
        if (clave in conteo) conteo[clave] += 1;
      });
      return Object.entries(conteo).map(([fecha, cantidad]) => ({ fecha, cantidad, etiqueta: formatearMes(fecha) }));
    }

    for (let fecha = new Date(inicio); fecha <= fin; fecha.setDate(fecha.getDate() + 1)) conteo[aFechaISO(fecha)] = 0;
    pedidos.forEach((pedido) => {
      if (pedido.fechaRegistro in conteo) conteo[pedido.fechaRegistro] += 1;
    });
    return Object.entries(conteo).map(([fecha, cantidad]) => ({
      fecha,
      cantidad,
      etiqueta: crearFechaLocal(fecha).toLocaleDateString("es-PE", { weekday: "short", day: "numeric" }),
    }));
  }, [pedidos, fechaInicio, fechaFin, agrupacion]);

  const maxCantidad = Math.max(...datos.map((dato) => dato.cantidad), 1);
  const esMensual = agrupacion === "mes" || !fechaInicio;

  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm">
      <h4 className="font-bold text-xl text-on-surface mb-6">Pedidos por {esMensual ? "mes" : "dia"}</h4>
      <div className="h-48 flex flex-col justify-end overflow-x-auto">
        <div className="flex-1 flex items-end justify-between gap-2 px-2 min-w-max">
          {datos.map((dato) => (
            <div key={dato.fecha} className="w-10 sm:w-12 flex flex-col items-center h-full">
              <span className="text-xs font-bold text-on-surface mb-1">{dato.cantidad}</span>
              <div className="w-full flex-1 bg-primary-container/5 rounded-t-lg relative">
                <div className="bg-blue-600 w-full rounded-t-lg absolute bottom-0 transition-all duration-500" style={{ height: `${(dato.cantidad / maxCantidad) * 100}%` }} />
              </div>
              <span className="text-xs font-medium text-outline capitalize mt-1 text-center">{dato.etiqueta}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrdersByDayChart;
