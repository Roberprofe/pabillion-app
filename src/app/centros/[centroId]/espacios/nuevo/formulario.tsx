import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { crearEspacio } from "@/app/centros/actions";

type Props = {
  centroNombre: string;
  centroId: string;
};

export default function FormularioCreacionEspacio({
  centroNombre,
  centroId,
}: Props) {
  return (
    /*no convierte el identificador en un secreto ni impide que un usuario manipule una petición. Crea una nueva función con el id vinculado*/
    <form action={crearEspacio.bind(null, centroId)} className="space-y-6">
      <div className="grid w-full items-center gap-1.5">
        <Label htmlFor="nombre">Nombre del espacio</Label>
        <Input
          type="text"
          name="nombreEspacio"
          id="nombre"
          min={1}
          max={80}
          required
        />
        <p hidden>Centro: {centroNombre}</p>
      </div>
      <Button type="submit" variant="default">
        Crear espacio
      </Button>
    </form>
  );
}
