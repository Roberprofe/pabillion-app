import "server-only";

import { getPrisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";

export class CentroInexistenteError extends Error {}

export class EspacioDuplicadoError extends Error {}

export function conflictoUnicidad(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  );
}

export async function insertarEspacio(
  nombreCentro: string,
  nombreEspacio: string,
) {
  const centro = await getPrisma().centro.findUnique({
    where: { nombre: nombreCentro },
    select: { id: true },
  });

  if (centro === null) {
    throw new CentroInexistenteError("El centro no existe");
  }

  // Falta una manera de encontrar si existe un espacio dentro de un centro
  const existe = await getPrisma().centro.findUnique({
    where: {
      AND: [{ nombre: nombreEspacio }, { centroId: centro.id }],
    },
    select: { id: true },
  });

  if (existe) {
    throw new EspacioDuplicadoError(
      "Ya existe un espacio con ese nombre en este centro",
    );
  }
  return getPrisma().espacio.create({
    data: {
      nombre: nombreEspacio,
      centroId: centro.id,
    },
    select: { id: true },
  });
}
