import {
  obtenerActividades,
  type SituacionActividad,
} from "@/lib/data/actividades";
import { ActivityCard } from "@/components/actividades/activity-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  searchParams: Promise<{
    busqueda?: string;
    situacionActividad?: string;
  }>;
};

export default async function ActividadesPage({ searchParams }: Props) {
  const params = await searchParams;

  // read URL params
  const busqueda = params.busqueda ?? "";

  // Validate activity status
  const situaciones: SituacionActividad[] = ["TODAS", "ACTIVAS", "INACTIVAS"];

  const situacionActividad = situaciones.includes(
    params.situacionActividad as SituacionActividad,
  )
    ? (params.situacionActividad as SituacionActividad)
    : "TODAS";
  const actividades = await obtenerActividades(situacionActividad, busqueda);

  return (
    <main className="mx-auto space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Actividades</h1>
          <p className="text-muted-foreground">
            {" "}
            Consulta las actividades disponibles en nuestros centros.
          </p>
        </div>
        <Button asChild>
          <Link href="/actividades/nueva">Nueva actividad</Link>
        </Button>
      </header>

      <form
        action="/actividades"
        method="GET"
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <input
          type="text"
          name="busqueda"
          placeholder="Buscar actividades..."
          defaultValue={busqueda}
          className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring sm:w-[400px]"
        />

        <select
          name="situacionActividad"
          defaultValue={situacionActividad}
          className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring sm:w-52"
        >
          <option value="TODAS">Todas las actividades</option>
          <option value="ACTIVAS">Activas</option>
          <option value="INACTIVAS">Inactivas</option>
        </select>

        <button
          type="submit"
          className="h-10 rounded-md border bg-background px-5 text-sm font-medium transition-colors hover:bg-accent"
        >
          Buscar
        </button>
      </form>

      {actividades.length === 0 ? (
        <p className="text-muted-foreground">No hay actividades disponibles.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {actividades.map((actividad) => (
            <ActivityCard key={actividad.id} actividad={actividad} />
          ))}
        </div>
      )}
    </main>
  );
}
