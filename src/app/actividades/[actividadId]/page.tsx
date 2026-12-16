import Link from "next/link";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ObtenerActividadPorId } from "@/lib/data/actividades";

interface ActividadPageProps {
  params: Promise<{
    actividadId: string;
  }>;
}

function formatearFecha(fecha: Date) {
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(fecha);
}

function formatearHora(fecha: Date) {
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(fecha);
}

export default async function ActividadPage({ params }: ActividadPageProps) {
  const { actividadId } = await params;

  const actividad = await ObtenerActividadPorId(actividadId);

  if (!actividad) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Activity information */}
      <div className="space-y-4">
        <Button asChild variant="outline" size="sm">
          <Link href="/actividades">Volver a actividades</Link>
        </Button>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">
              {actividad.nombre}
            </h1>

            <Badge variant={actividad.activo ? "default" : "secondary"}>
              {actividad.activo ? "Activa" : "Inactiva"}
            </Badge>
          </div>

          {actividad.descripcion && (
            <p className="text-muted-foreground">{actividad.descripcion}</p>
          )}
        </div>
      </div>

      {/* Upcoming sessions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Próximas sesiones</h2>

        {actividad.sesiones.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              Esta actividad no tiene próximas sesiones
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Programación de la actividad
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="px-4 py-3 font-medium">Fecha</th>
                      <th className="px-4 py-3 font-medium">Inicio</th>
                      <th className="px-4 py-3 font-medium">Fin</th>
                      <th className="px-4 py-3 font-medium">Centro</th>
                      <th className="px-4 py-3 font-medium">Espacio</th>
                      <th className="px-4 py-3 font-medium">Estado</th>
                    </tr>
                  </thead>

                  <tbody>
                    {actividad.sesiones.map((sesion) => (
                      <tr
                        key={sesion.id}
                        className="border-b last:border-0 hover:bg-muted/50"
                      >
                        <td className="whitespace-nowrap px-4 py-4">
                          {formatearFecha(sesion.inicio)}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          {formatearHora(sesion.inicio)}
                        </td>

                        <td className="whitespace-nowrap px-4 py-4">
                          {formatearHora(sesion.fin)}
                        </td>

                        <td className="px-4 py-4">
                          {sesion.espacio.centro.nombre}
                        </td>

                        <td className="px-4 py-4">{sesion.espacio.nombre}</td>

                        <td className="px-4 py-4">
                          <Badge
                            variant={
                              sesion.estado === "PROGRAMADA"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {sesion.estado === "PROGRAMADA"
                              ? "Programada"
                              : "Cancelada"}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
