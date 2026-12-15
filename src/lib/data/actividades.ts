import "server-only";
import { getPrisma } from "@/lib/prisma";

export type SituacionActividad = "TODAS" | "ACTIVAS" | "INACTIVAS";

// Get activities and their sessions, optionally filtering by activity status.
export async function obtenerActividadesConSesiones(
  situacion: SituacionActividad = "TODAS",
) {
  return getPrisma().actividad.findMany({
    // TODAS: no status condition.
    // ACTIVAS: activo = true.
    // INACTIVAS: activo = false.
    where: situacion === "TODAS" ? {} : { activo: situacion === "ACTIVAS" },
    orderBy: {
      nombre: "asc",
    },
    select: {
      id: true,
      nombre: true,
      descripcion: true,
      activo: true,
      sesiones: {
        orderBy: {
          inicio: "asc",
        },
        select: {
          id: true,
          inicio: true,
          fin: true,
          estado: true,
          espacio: {
            select: {
              id: true,
              nombre: true,
              centro: {
                select: {
                  id: true,
                  nombre: true,
                },
              },
            },
          },
        },
      },
    },
  });
}

// Get actividades
export async function obtenerActividades(
  situacion: SituacionActividad = "TODAS",
  busqueda: string = "",
) {
  return getPrisma().actividad.findMany({
    where: {
      // filter by status
      ...(situacion !== "TODAS" && {
        activo: situacion === "ACTIVAS",
      }),
      // search by activity name
      ...(busqueda.trim() && {
        nombre: {
          contains: busqueda.trim(),
          mode: "insensitive",
        },
      }),
    },
    select: {
      id: true,
      nombre: true,
      descripcion: true,
      activo: true,
    },
    orderBy: {
      nombre: "asc",
    },
  });
}

// GET one activity by ID, including its coming sessions
export async function ObtenerActividadPorId(actividadId: string) {
  const ahora = new Date();

  return getPrisma().actividad.findUnique({
    where: {
      id: actividadId,
    },
    select: {
      id: true,
      nombre: true,
      descripcion: true,
      activo: true,
      sesiones: {
        where: {
          inicio: {
            gte: ahora,
          },
        },
        orderBy: {
          inicio: "asc",
        },
        select: {
          id: true,
          inicio: true,
          fin: true,
          estado: true,
          espacio: {
            select: {
              nombre: true,
              centro: {
                select: {
                  nombre: true,
                },
              },
            },
          },
        },
      },
    },
  });
}
