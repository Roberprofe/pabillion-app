import { connection } from "next/server";
import { obtenerCentroPorId } from "@/lib/data/centros";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Link from "next/link";

export function toHoursAndMinutes(totalMinutes = 0) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}:${minutes < 10 ? `0${minutes}` : `${minutes}`}`;
}

// La función CentroPage recibe parámetros, que son de tipo Promise, que resuelve a centroId, que es de tipo string
export default async function CentroPage({
  params,
}: {
  params: Promise<{ centroId: string }>;
}) {
  await connection();
  // centroId aquí es un string, que coge de los parámetros recibidos por la función
  // await es necesario porque tiene que resolver una promesa
  const { centroId } = await params;

  // el string de centroId se puede usar para obtener un centro
  const centro = await obtenerCentroPorId(centroId);

  if (centro === null) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
      <header className="space-y-2 flex flex-col flex-row items-center justify-between">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            {centro.nombre}
          </h1>
          <p className="text-muted-foregound">
            Lista de espacios de {centro.nombre}.
          </p>
        </div>
        <Button
          asChild
          variant="default">
          <Link href={`/centros/${centro.id}/espacios/nuevo`}>Añadir espacio</Link>
        </Button>
      </header>
      {centro.espacios.length === 0 ? (
        <h2>Este centro no tiene espacios</h2>
      ) : (
        <section className="grid gap-5 mt-6">
          <h2>Espacios disponibles</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Espacio</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {centro.espacios.map((espacio) => (
                <TableRow key={espacio.id}>
                  <TableCell>{espacio.nombre}</TableCell>
                  <TableCell>{espacio.activo ? "Inactivo" : "Activo"}</TableCell>
                </TableRow>
                ))}
              </TableBody>
              <TableFooter>
              </TableFooter>
            </Table>
        </section>
      )}
    </main>
  );
}
