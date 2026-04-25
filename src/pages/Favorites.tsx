import { Heart } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CarCard } from "@/components/CarCard";
import { cars } from "@/data/cars";

const Favorites = () => {
  const saved = cars.slice(0, 2);
  return (
    <AppShell>
      <header className="px-5 pb-4 pt-6">
        <div className="text-xs font-medium text-muted-foreground">Tus autos</div>
        <h1 className="font-display text-3xl font-extrabold">Guardados</h1>
      </header>
      {saved.length === 0 ? (
        <div className="mx-5 mt-10 rounded-3xl bg-muted p-10 text-center">
          <Heart className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
          <p className="font-display text-lg font-bold">Aún no guardas autos</p>
          <p className="mt-1 text-sm text-muted-foreground">Toca el corazón en cualquier anuncio</p>
        </div>
      ) : (
        <div className="space-y-5 px-5">
          {saved.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      )}
    </AppShell>
  );
};

export default Favorites;
