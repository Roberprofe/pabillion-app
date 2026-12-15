import type { EstadoReserva } from "@/generated/prisma/client";

// Texto y colores de cada estado. El texto siempre nombra el estado;
// el color solo lo refuerza.
export const ESTADOS_VISIBLES: Record<EstadoReserva, { texto: string; clases: string }> = {
  PENDIENTE: { texto: "Pendiente", clases: "border-amber-200 bg-amber-100 text-amber-800" },
  CONFIRMADA: { texto: "Confirmada", clases: "border-green-200 bg-green-100 text-green-800" },
  RECHAZADA: { texto: "Rechazada", clases: "border-red-200 bg-red-100 text-red-800" },
  CANCELADA: { texto: "Cancelada", clases: "border-gray-200 bg-gray-100 text-gray-600" },
};

// Fechas siempre en hora de Madrid, sin depender de la zona del servidor.
const ZONA = "Europe/Madrid";

const formatoDia = new Intl.DateTimeFormat("es-ES", {
  timeZone: ZONA,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const formatoHora = new Intl.DateTimeFormat("es-ES", {
  timeZone: ZONA,
  hour: "2-digit",
  minute: "2-digit",
});

// «jueves, 19 de noviembre de 2026»
export function formatearDia(fecha: Date) {
  return formatoDia.format(fecha);
}

// «17:00»
export function formatearHora(fecha: Date) {
  return formatoHora.format(fecha);
}

const formatoDiaCorto = new Intl.DateTimeFormat("es-ES", {
  timeZone: ZONA,
  weekday: "short",
  day: "numeric",
  month: "numeric",
  year: "numeric",
});

// «jue, 19/11/2026»
export function formatearDiaCorto(fecha: Date) {
  return formatoDiaCorto.format(fecha);
}

// «17:00 – 18:00», o con el día de fin si la reserva acaba otro día:
// «23:00 – mar, 3/11/2026, 01:00».
export function formatearFranja(inicio: Date, fin: Date) {
  const horaFin = formatearHora(fin);
  const mismoDia = formatearDiaCorto(inicio) === formatearDiaCorto(fin);

  return `${formatearHora(inicio)} – ${mismoDia ? horaFin : `${formatearDiaCorto(fin)}, ${horaFin}`}`;
}

