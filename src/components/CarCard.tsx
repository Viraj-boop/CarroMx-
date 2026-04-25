import { Link } from "react-router-dom";
import { BadgeCheck, Heart, MapPin, Sparkles, Gauge, Calendar } from "lucide-react";
import { useState } from "react";
import { type Car, formatMXN } from "@/data/cars";
import { cn } from "@/lib/utils";

export const CarCard = ({ car, priority = false }: { car: Car; priority?: boolean }) => {
  const [liked, setLiked] = useState(false);
  return (
    <Link
      to={`/car/${car.id}`}
      className="group block overflow-hidden rounded-3xl bg-card shadow-card transition-all duration-500 ease-out-expo hover:shadow-elevated hover:-translate-y-1"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 gradient-dark-overlay" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            {car.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-foreground shadow-float">
                <Sparkles className="h-3 w-3" /> Destacado
              </span>
            )}
            {car.seller.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-verified px-2.5 py-1 text-[10px] font-bold text-verified-foreground shadow-float">
                <BadgeCheck className="h-3 w-3" /> Verificado
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked((v) => !v);
            }}
            className="grid h-10 w-10 place-items-center rounded-full bg-background/90 backdrop-blur-md transition-transform active:scale-90"
            aria-label="Guardar"
          >
            <Heart className={cn("h-5 w-5 transition-colors", liked ? "fill-primary text-primary" : "text-foreground")} />
          </button>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="mb-1 flex items-center gap-1.5 text-xs opacity-90">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{car.location}</span>
          </div>
          <h3 className="font-display text-xl font-bold leading-tight">
            {car.brand} {car.model}
          </h3>
          <div className="mt-1 flex items-center gap-3 text-[11px] opacity-90">
            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{car.year}</span>
            <span className="inline-flex items-center gap-1"><Gauge className="h-3 w-3" />{(car.km / 1000).toFixed(0)}k km</span>
            <span>{car.transmission}</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider opacity-70">Precio</div>
              <div className="font-display text-2xl font-extrabold">{formatMXN(car.price)}</div>
            </div>
            <span className="rounded-full bg-primary px-4 py-2 text-xs font-bold shadow-elevated">
              Ver detalle
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};
