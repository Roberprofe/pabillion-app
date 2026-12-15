import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { IconArrowLeft, IconClock } from "@tabler/icons-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EstadoReserva } from "@/generated/prisma/client";
import { obtenerReservaPorId, type ReservaDetalle } from "@/lib/data/reservas";
import { ESTADOS_VISIBLES, formatearDia, formatearHora } from "@/app/reservas/formato";

export const metadata: Metadata = { title: "Detalle de solicitud" };

type DetallePageProps = {
  params: Promise<{ reservaId: string }>;
};

export default async function DetalleSolicitudPage({ params }: DetallePageProps) {
  await connection();

  const { reservaId } = await params;

  let reserva: ReservaDetalle | null;

  try {
    reserva = await obtenerReservaPorId(reservaId);
  } catch (error) {
    console.error("Error al cargar la solicitud:", error);

    return (
      <main className="mx-auto max-w-3xl p-6 md:p-10">
        <h1 className="text-3xl font-bold">Detalle de solicitud</h1>

        <p role="alert" className="mt-4 rounded-lg border border-red-300 p-4">
          No se ha podido cargar la solicitud. Comprueba la conexión con la base de datos.
        </p>
      </main>
    );
  }

  // Fuera del try: notFound() lanza un error especial que Next.js tiene que recibir.
  if (!reserva) notFound();

  const estado = ESTADOS_VISIBLES[reserva.estado];
  const diaInicio = formatearDia(reserva.inicio);
  const diaFin = formatearDia(reserva.fin);

  // B-06 permite solicitudes de varios días: si el fin cae otro día, se indica.
  const fin =
    diaInicio === diaFin ? formatearHora(reserva.fin) : `${diaFin}, ${formatearHora(reserva.fin)}`;

  const datos = [
    { etiqueta: "Solicitante", valor: reserva.solicitante.nombre },
    { etiqueta: "Centro", valor: reserva.espacio.centro.nombre },
    { etiqueta: "Espacio", valor: reserva.espacio.nombre },
    { etiqueta: "Fecha", valor: diaInicio },
    { etiqueta: "Inicio", valor: formatearHora(reserva.inicio) },
    { etiqueta: "Fin", valor: fin },
  ];

  return (
    <main className="mx-auto max-w-3xl p-6 md:p-10">
      <Button asChild variant="ghost" className="-ml-2.5">
        <Link href="/reservas">
          <IconArrowLeft aria-hidden="true" />
          Volver a reservas
        </Link>
      </Button>

      <header className="mt-6 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Detalle de solicitud</h1>

          <Badge variant="outline" className={estado.clases}>
            {estado.texto}
          </Badge>
        </div>

        <p className="mt-2 text-muted-foreground">
          Solicitud de reserva de un espacio. Vista de consulta: no se puede confirmar, rechazar
          ni editar desde aquí.
        </p>
      </header>

      {reserva.estado === EstadoReserva.PENDIENTE && (
        <Alert className="mb-6 border-amber-300 bg-amber-50 text-amber-900">
          <IconClock aria-hidden="true" />
          <AlertTitle>Esta solicitud todavía no ocupa el espacio</AlertTitle>
          <AlertDescription className="text-amber-800">
            Está pendiente de revisión por Recepción y no bloquea la franja mientras no se
            confirme. Esto no significa que la franja esté libre: puede haber otra reserva
            confirmada, un cierre o una sesión en ese horario.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Datos de la solicitud</CardTitle>
          <CardDescription>Quién la pidió, dónde y para cuándo.</CardDescription>
        </CardHeader>

        <CardContent>
          <dl className="grid gap-5 sm:grid-cols-2">
            {datos.map(({ etiqueta, valor }) => (
              <div key={etiqueta}>
                <dt className="text-sm text-muted-foreground">{etiqueta}</dt>
                <dd className="mt-1 font-semibold">{valor}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      <p className="mt-4 text-sm text-muted-foreground">Horas en Europe/Madrid.</p>
    </main>
  );
}