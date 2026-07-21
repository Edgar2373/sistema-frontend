import MetricCard from "./MetricCard";

function MetricsSection({ totalPedidos, etiquetaPeriodo, pedidosPendientes, pedidosEnRuta, pedidosEntregados, pedidosCancelados, repartidoresDisponibles, repartidoresTotal, vehiculosActivos }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      <MetricCard titulo={`Pedidos ${etiquetaPeriodo}`} valor={totalPedidos} icono="local_shipping" colorIcono="text-primary" subtexto={`${pedidosEntregados} entregados ${etiquetaPeriodo}`} />
      <MetricCard titulo="Pendientes" valor={pedidosPendientes} icono="pending_actions" colorIcono="text-[#FFA000]" subtexto="Del periodo seleccionado" />
      <MetricCard titulo="En ruta" valor={pedidosEnRuta} icono="alt_route" colorIcono="text-[#1976D2]" subtexto="Del periodo seleccionado" />
      <MetricCard titulo="Entregados" valor={pedidosEntregados} icono="check_circle" colorIcono="text-[#43A047]" subtexto="Del periodo seleccionado" />
      <MetricCard titulo="Cancelados" valor={pedidosCancelados} icono="cancel" colorIcono="text-[#E53935]" subtexto="Del periodo seleccionado" />
      <MetricCard titulo="Repartidores" valor={`${repartidoresDisponibles}/${repartidoresTotal}`} icono="person_pin_circle" colorIcono="text-secondary" subtexto="Disponibles actualmente" />
      <MetricCard titulo="Vehiculos activos" valor={vehiculosActivos} icono="local_shipping" colorIcono="text-tertiary" subtexto="En operacion actualmente" />
      <MetricCard titulo={`Total ${etiquetaPeriodo}`} valor={totalPedidos} icono="inventory_2" colorIcono="text-primary" subtexto={`Pedidos ${etiquetaPeriodo}`} />
    </div>
  );
}

export default MetricsSection;
