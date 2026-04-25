import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CarCard } from "@/components/CarCard";
import { cars, brands, locations } from "@/data/cars";
import { cn } from "@/lib/utils";

const Index = () => {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("Todas");
  const [location, setLocation] = useState("Todo México");

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      const q = query.toLowerCase();
      const matchQ = !q || `${c.brand} ${c.model}`.toLowerCase().includes(q);
      const matchB = brand === "Todas" || c.brand === brand;
      const matchL = location === "Todo México" || c.location.includes(location);
      return matchQ && matchB && matchL;
    });
  }, [query, brand, location]);

  return (
    <AppShell>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 px-5 pb-3 pt-6 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-muted-foreground">Hola, bienvenido a</div>
            <h1 className="font-display text-3xl font-extrabold leading-none">
              Carro<span className="text-primary">Mx</span>
            </h1>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-full gradient-warm text-primary-foreground shadow-elevated">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="flex h-12 flex-1 items-center gap-2 rounded-2xl bg-muted px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar marca, modelo..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <button className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
            <SlidersHorizontal className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Filters */}
      <section className="mt-2">
        <div className="flex gap-2 overflow-x-auto px-5 pb-3 scrollbar-hide">
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => setBrand(b)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ease-out-expo",
                brand === b
                  ? "bg-secondary text-secondary-foreground shadow-float"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              )}
            >
              {b}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto px-5 pb-4 scrollbar-hide">
          {locations.map((l) => (
            <button
              key={l}
              onClick={() => setLocation(l)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all",
                location === l
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground"
              )}
            >
              📍 {l}
            </button>
          ))}
        </div>
      </section>

      {/* Hero promo */}
      <div className="mx-5 mb-5 overflow-hidden rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <div className="text-[11px] font-bold uppercase tracking-widest opacity-90">Nuevo · IA</div>
        <h2 className="mt-1 font-display text-2xl font-extrabold leading-tight">
          Vende más rápido con respuestas automáticas en WhatsApp
        </h2>
        <button className="mt-4 rounded-full bg-background px-5 py-2.5 text-xs font-bold text-foreground shadow-float">
          Activar IA gratis →
        </button>
      </div>

      {/* Feed */}
      <section className="space-y-5 px-5">
        <div className="flex items-baseline justify-between">
          <h3 className="font-display text-xl font-bold">Recomendados</h3>
          <span className="text-xs text-muted-foreground">{filtered.length} autos</span>
        </div>
        {filtered.map((car, i) => (
          <CarCard key={car.id} car={car} priority={i === 0} />
        ))}
        {filtered.length === 0 && (
          <div className="rounded-3xl bg-muted p-10 text-center">
            <p className="font-display text-lg font-bold">Sin resultados</p>
            <p className="mt-1 text-sm text-muted-foreground">Prueba con otros filtros</p>
          </div>
        )}
      </section>
    </AppShell>
  );
};

export default Index;
