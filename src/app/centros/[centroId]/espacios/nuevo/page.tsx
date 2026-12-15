import { connection } from "next/server";
import { obtenerCentroPorId } from "@/lib/data/centros";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import FormularioCreacionEspacio from "./formulario";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Link from 'next/link';

const errores: Record<string, string> = {
  datos: "El centro ha de contener entre 0 y 80 caracteres",
  duplicado: "Un centro con ese nombre ya existe.",
  guardado:
    "No se pudo crear el centro. Comprueba la conexión e inténtalo de nuevo.",
};

// La función CentroPage recibe parámetros, que son de tipo Promise, que resuelve a centroId, que es de tipo string
export default async function NuevoEspacioPage({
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
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold tracking-tight">
            Añadir un espacio
          </CardTitle>
          <CardDescription>
            Añade un espacio a {centro.nombre}.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 pt-2">
          <FormularioCreacionEspacio centroId={centro.id} centroNombre={centro.nombre} />
          <section className="flex flex-row items-center gap-3">
            <Button variant="default">Crear espacio</Button>
            <Button variant="outline" className="border-red-600 text-red-600">
                <Link href={`/centros/${centroId}`}>Cerrar</Link>
            </Button>
          </section>
        </CardContent>
      </Card>
    </main>
  );
}