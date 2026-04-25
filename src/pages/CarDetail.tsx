import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Calendar, Flag, Fuel, Gauge, Heart, MapPin, MessageCircle, Settings2, Share2, Sparkles, Star } from "lucide-react";
import { cars, formatMXN } from "@/data/cars";
import { useState } from "react";
import { cn } from "@/lib/utils";

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const [liked, setLiked] = useState(false);

  if (!car) return <div className="p-10 text-center">Auto no encontrado</div>;

  const wa = `https://wa.me/${car.seller.phone}?text=${encodeURIComponent(
    `Hola, me interesa tu ${car.brand} ${car.model} ${car.year} publicado en CarroMx.`
  )}`;

  const specs = [
    { icon: Calendar, label: "Año", value: car.year },
    { icon: Gauge, label: "Kilometraje", value: `${car.km.toLocaleString("es-MX")} km` },
    { icon: Settings2, label: "Transmisión", value: car.transmission },
    { icon: Fuel, label: "Combustible", value: car.fuel },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="mx-auto max-w-md">
        {/* Image */}
        <div className="relative aspect-square w-full overflow-hidden">
          <img src={car.image} alt={`${car.brand} ${car.model}`} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <button onClick={() => navigate(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-background/90 backdrop-blur shadow-float">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              <button className="grid h-11 w-11 place-items-center rounded-full bg-background/90 backdrop-blur shadow-float">
                <Share2 className="h-5 w-5" />
              </button>
              <button onClick={() => setLiked((v) => !v)} className="grid h-11 w-11 place-items-center rounded-full bg-background/90 backdrop-blur shadow-float">
                <Heart className={cn("h-5 w-5", liked && "fill-primary text-primary")} />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="-mt-6 rounded-t-[2rem] bg-background px-5 pb-8 pt-6">
          <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {car.location}
          </div>
          <h1 className="font-display text-3xl font-extrabold leading-tight">
            {car.brand} {car.model}
          </h1>
          <div className="mt-1 font-display text-3xl font-extrabold text-primary">{formatMXN(car.price)}</div>

          {/* AI summary */}
          <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Resumen con IA
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">{car.aiSummary}</p>
          </div>

          {/* Specs */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {specs.map((s) => (
              <div key={s.label} className="rounded-2xl bg-muted p-4">
                <s.icon className="mb-2 h-5 w-5 text-primary" />
                <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
                <div className="font-display text-lg font-bold">{s.value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <h2 className="mt-7 font-display text-lg font-bold">Descripción</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{car.description}</p>

          {/* Seller */}
          <h2 className="mt-7 font-display text-lg font-bold">Vendedor</h2>
          <div className="mt-2 flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
            <div className="grid h-12 w-12 place-items-center rounded-full gradient-warm font-display text-lg font-bold text-primary-foreground">
              {car.seller.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold">{car.seller.name}</span>
                {car.seller.verified && <BadgeCheck className="h-4 w-4 text-verified" />}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 fill-accent text-accent" />
                {car.seller.rating} · {car.seller.verified ? "Verificado" : "Sin verificar"}
              </div>
            </div>
          </div>

          <button className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-destructive">
            <Flag className="h-3.5 w-3.5" /> Reportar publicación
          </button>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-5 py-4 backdrop-blur-xl pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md gap-2">
          <Link to="/" className="grid h-14 w-14 place-items-center rounded-2xl bg-muted">
            <MessageCircle className="h-5 w-5" />
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-whatsapp font-bold text-whatsapp-foreground shadow-elevated transition-transform active:scale-[0.98]"
          >
            <MessageCircle className="h-5 w-5" />
            Chatear por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
