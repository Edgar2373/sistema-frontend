import { useEffect, useState } from "react";
import { getPedidos, getRepartidores, getVehiculos, getDetallesPedido } from "../../services/dashboardService";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import MetricsSection from "../../components/dashboard/MetricsSection";
import OrdersByStatusChart from "../../components/dashboard/OrdersByStatusChart";
import OrdersByDayChart from "../../components/dashboard/OrdersByDayChart";
import TopProductsChart from "../../components/dashboard/TopProductsChart";
import RecentOrdersTable from "../../components/dashboard/RecentOrdersTable";
import TopDriversTable from "../../components/dashboard/TopDriversTable";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const aFechaISO = (fecha) => `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;

function obtenerRango(periodo, fechaEspecifica) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (periodo === "todos") return { fechaInicio: null, fechaFin: null, etiqueta: "historicos", agrupacion: "mes" };
  if (periodo === "fecha") return { fechaInicio: fechaEspecifica, fechaFin: fechaEspecifica, etiqueta: "ese dia", agrupacion: "dia" };
  if (periodo === "hoy") {
    const fecha = aFechaISO(hoy);
    return { fechaInicio: fecha, fechaFin: fecha, etiqueta: "hoy", agrupacion: "dia" };
  }
  if (periodo === "semana") {
    const inicio = new Date(hoy);
    inicio.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7));
    const fin = new Date(inicio);
    fin.setDate(inicio.getDate() + 6);
    return { fechaInicio: aFechaISO(inicio), fechaFin: aFechaISO(fin), etiqueta: "esta semana", agrupacion: "dia" };
  }
  if (periodo === "mes") {
    const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);
    return { fechaInicio: aFechaISO(inicio), fechaFin: aFechaISO(fin), etiqueta: "este mes", agrupacion: "dia" };
  }
  return {
    fechaInicio: aFechaISO(new Date(hoy.getFullYear(), 0, 1)),
    fechaFin: aFechaISO(new Date(hoy.getFullYear(), 11, 31)),
    etiqueta: "este ano",
    agrupacion: "mes",
  };
}

function DashboardAdmin() {
  const [pedidos, setPedidos] = useState([]);
  const [repartidores, setRepartidores] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);
  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [periodo, setPeriodo] = useState("hoy");
  const [fechaEspecifica, setFechaEspecifica] = useState(() => aFechaISO(new Date()));

  const rango = obtenerRango(periodo, fechaEspecifica);
  const { fechaInicio, fechaFin } = rango;

  useEffect(() => {
    let activo = true;

    const cargarDatos = async () => {
      try {
        setLoading(true);
        const [pedidosObtenidos, repartidoresObtenidos, vehiculosObtenidos, detallesObtenidos] = await Promise.all([
          getPedidos(fechaInicio, fechaFin),
          getRepartidores(),
          getVehiculos(),
          getDetallesPedido(),
        ]);
        if (!activo) return;
        setPedidos(pedidosObtenidos);
        setRepartidores(repartidoresObtenidos);
        setVehiculos(vehiculosObtenidos);
        setDetalles(detallesObtenidos);
      } catch (err) {
        console.error("Error al cargar dashboard:", err);
      } finally {
        if (activo) setLoading(false);
      }
    };

    cargarDatos();
    return () => { activo = false; };
  }, [fechaInicio, fechaFin]);

  if (loading) return <LoadingSpinner />;

  const pedidosPendientes = pedidos.filter((pedido) => pedido.estadoPedido?.nombreEstado === "PENDIENTE");
  const pedidosEnRuta = pedidos.filter((pedido) => pedido.estadoPedido?.nombreEstado === "EN_RUTA");
  const pedidosEntregados = pedidos.filter((pedido) => pedido.estadoPedido?.nombreEstado === "ENTREGADO");
  const pedidosCancelados = pedidos.filter((pedido) => pedido.estadoPedido?.nombreEstado === "CANCELADO");
  const repartidoresDisponibles = repartidores.filter((repartidor) => repartidor.estadoRepartidor === "DISPONIBLE");
  const vehiculosActivos = vehiculos.filter((vehiculo) => vehiculo.estadoVehiculo === "ACTIVO");
  const idsPedidosFiltrados = new Set(pedidos.map((pedido) => pedido.idPedido));
  const detallesFiltrados = detalles.filter((detalle) => idsPedidosFiltrados.has(detalle.pedido?.idPedido));

  return (
    <>
      <DashboardHeader periodo={periodo} fechaEspecifica={fechaEspecifica} onPeriodoChange={setPeriodo} onFechaChange={setFechaEspecifica} />
      <MetricsSection
        totalPedidos={pedidos.length}
        etiquetaPeriodo={rango.etiqueta}
        pedidosPendientes={pedidosPendientes.length}
        pedidosEnRuta={pedidosEnRuta.length}
        pedidosEntregados={pedidosEntregados.length}
        pedidosCancelados={pedidosCancelados.length}
        repartidoresDisponibles={repartidoresDisponibles.length}
        repartidoresTotal={repartidores.length}
        vehiculosActivos={vehiculosActivos.length}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrdersByStatusChart pendientes={pedidosPendientes.length} enRuta={pedidosEnRuta.length} entregados={pedidosEntregados.length} cancelados={pedidosCancelados.length} />
        <OrdersByDayChart pedidos={pedidos} fechaInicio={rango.fechaInicio} fechaFin={rango.fechaFin} agrupacion={rango.agrupacion} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProductsChart detalles={detallesFiltrados} />
        <TopDriversTable pedidos={pedidos} repartidores={repartidores} />
      </div>
      <RecentOrdersTable pedidos={pedidos} />
    </>
  );
}

export default DashboardAdmin;
