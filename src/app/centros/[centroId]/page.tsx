import { connection } from "next/server";
import { obtenerCentroPorId } from "@/lib/data/centros";
import { notFound } from "next/navigation";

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
    <div>
      <h1>{centro.nombre}</h1>
      {centro.espacios.length === 0 ? (
        <h2>No hay espacios en este centro</h2>
      ) : (
        <section>
          <h2>Espacios disponibles: </h2>
          {centro.espacios.map((espacio) => (
            <article key={espacio.id}>
              <p>{espacio.nombre}</p>
              <p>{espacio.activo ? "inactivo" : "activo"}</p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
