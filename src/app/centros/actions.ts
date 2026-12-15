"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  insertarCentro,
  conflictoUnicidad,
  CentroDuplicadoError,
} from "@/lib/mutations/centros";

import {
  insertarEspacio,
  EspacioDuplicadoError,
} from "@/lib/mutations/espacios";

export async function crearCentro(formulario: FormData): Promise<void> {
  const nombreRecibido = formulario.getAll("nombre");
  if (nombreRecibido.length !== 1 || typeof nombreRecibido[0] !== "string") {
    redirect("/centros/nuevo?error=datos");
  }

  const nombreCentro = nombreRecibido[0].trim();
  if (nombreCentro.length == 0 || nombreCentro.length > 80) {
    redirect("/centros/nuevo?error=datos");
  }

  let fallo: "duplicado" | "guardado" | null = null;
  try {
    await insertarCentro(nombreCentro);
  } catch (error) {
    fallo =
      conflictoUnicidad(error) || error instanceof CentroDuplicadoError
        ? "duplicado"
        : "guardado";
  }
  if (fallo) {
    redirect(`/centros/nuevo?error=${fallo}`);
  }

  revalidatePath("/centros");
  redirect("/centros?resultado=creado");
}

export async function crearEspacio(centroId: string, formulario: FormData): Promise<void> {
  const nombreRecibido = formulario.getAll("nombreEspacio");
  if (nombreRecibido.length !== 1 || typeof nombreRecibido[0] !== "string" || typeof centroId !== "string") {
    redirect(`/centros/${centroId}/espacios/nuevo?error=datos`);
  }

  const nombreEspacio = nombreRecibido[0].trim();
  if (nombreEspacio.length == 0 || nombreEspacio.length > 80) {
    redirect(`/centros/${centroId}/espacios/nuevo?error=datos`);
  }

  let fallo: "duplicado" | "guardado" | null = null;
  try {
    // Hay que encontrar una manera de que esta función reciba el nombre del centro a partir del slug
    await insertarEspacio(centroId, nombreEspacio);
  } catch (error) {
    console.error("ERROR AL CREAR ESPACIO:", error);
    fallo =
      conflictoUnicidad(error) || error instanceof EspacioDuplicadoError
        ? "duplicado"
        : "guardado";
  }
  if (fallo) {
    redirect(`/centros/${centroId}/espacios/nuevo?error=${fallo}`);
  }

  revalidatePath(`/centros/${centroId}/espacios`);
  redirect(`/centros/${centroId}?resultado=creado`);
}
