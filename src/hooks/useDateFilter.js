import { useState } from "react";

function inicioDelDia(fecha) {
  const d = new Date(fecha);
  d.setHours(0, 0, 0, 0);
  return d;
}

function finDelDia(fecha) {
  const d = new Date(fecha);
  d.setHours(23, 59, 59, 999);
  return d;
}

function getLunesDeEstaSemana() {
  const hoy = new Date();
  const dia = hoy.getDay();
  const diff = hoy.getDate() - dia + (dia === 0 ? -6 : 1);
  const lunes = new Date(hoy);
  lunes.setDate(diff);
  return inicioDelDia(lunes);
}

function calcularRango(tipo, fechaCustomInicio, fechaCustomFin) {
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(ayer.getDate() - 1);

  switch (tipo) {
    case "hoy":
      return { inicio: inicioDelDia(hoy), fin: finDelDia(hoy) };
    case "ayer":
      return { inicio: inicioDelDia(ayer), fin: finDelDia(ayer) };
    case "semana": {
      const lunes = getLunesDeEstaSemana();
      return { inicio: lunes, fin: finDelDia(hoy) };
    }
    case "mes": {
      const primeroMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
      return { inicio: inicioDelDia(primeroMes), fin: finDelDia(hoy) };
    }
    case "anio": {
      const primeroAnio = new Date(hoy.getFullYear(), 0, 1);
      return { inicio: inicioDelDia(primeroAnio), fin: finDelDia(hoy) };
    }
    case "rango":
      return {
        inicio: fechaCustomInicio ? inicioDelDia(fechaCustomInicio) : null,
        fin: fechaCustomFin ? finDelDia(fechaCustomFin) : null,
      };
    case "todo":
    default:
      return { inicio: null, fin: null };
  }
}

export default function useDateFilter(campoFecha, tipoDefault = "hoy") {
  const [filtro, setFiltro] = useState({
    tipo: tipoDefault,
    fechaInicio: null,
    fechaFin: null,
  });

  const rango = calcularRango(filtro.tipo, filtro.fechaInicio, filtro.fechaFin);

  const filtrarPorFecha = (item) => {
    if (!rango.inicio || !rango.fin) return true;

    const valorFecha = item[campoFecha];
    if (!valorFecha) return false;

    const fecha = new Date(valorFecha + "T00:00:00");
    return fecha >= rango.inicio && fecha <= rango.fin;
  };

  const cambiarFiltro = (nuevoTipo, customInicio, customFin) => {
    setFiltro({
      tipo: nuevoTipo,
      fechaInicio: customInicio || null,
      fechaFin: customFin || null,
    });
  };

  return { filtro, cambiarFiltro, filtrarPorFecha };
}
