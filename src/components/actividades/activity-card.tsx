import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface ActivityCardProps {
  actividad: {
    id: string;
    nombre: string;
    descripcion: string | null;
    activo: boolean;
  };
}

export function ActivityCard({ actividad }: ActivityCardProps) {
  return (
    <Card className="flex flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-lg font-bold">
            {actividad.nombre}
          </CardTitle>
          <Badge variant={actividad.activo ? "default" : "secondary"}>
            {actividad.activo ? "Activa" : "Inactiva"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {actividad.descripcion || "Sin descripción disponible."}
        </p>

        <Button asChild className="self-start" size="sm">
          <Link href={`/actividades/${actividad.id}`}>Ver actividad</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
