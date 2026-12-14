import Link from "next/link";
import { IconSearch } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

export default function SolicitudNoEncontrada() {
  return (
    <main className="mx-auto max-w-3xl p-6 md:p-10">
      <section className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-zinc-300 px-8 py-12 text-center">
        <IconSearch aria-hidden="true" className="size-8 text-muted-foreground" />

        <h1 className="text-2xl font-bold">Solicitud no encontrada</h1>

        <p className="text-muted-foreground">
          No existe ninguna solicitud con ese identificador. Puede que el enlace no sea correcto.
        </p>

        <Button asChild className="mt-2">
          <Link href="/reservas">Volver a reservas</Link>
        </Button>
      </section>
    </main>
  );
}