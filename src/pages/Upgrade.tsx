import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "free",
    name: "Gratis",
    price: "$0",
    period: "para siempre",
    features: ["Hasta 3 publicaciones", "WhatsApp básico", "Soporte por email"],
    cta: "Plan actual",
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$299",
    period: "por mes",
    features: [
      "Publicaciones ilimitadas",
      "Insignia Verificado",
      "IA: descripciones y respuestas",
      "Auto-respuestas WhatsApp",
      "Estadísticas avanzadas",
      "Prioridad en búsquedas",
    ],
    cta: "Mejorar a Pro",
    highlight: true,
  },
  {
    id: "boost",
    name: "Boost",
    price: "$99",
    period: "por anuncio · 7 días",
    features: ["Aparece arriba del feed", "Etiqueta destacado", "5x más visitas en promedio"],
    cta: "Destacar anuncio",
    highlight: false,
  },
];

const Upgrade = () => {
  const [selected, setSelected] = useState("pro");
  return (
    <AppShell>
      <header className="px-5 pb-2 pt-6 text-center">
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl gradient-warm shadow-elevated">
          <Crown className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="font-display text-3xl font-extrabold leading-tight">
          Vende más, vende mejor
        </h1>
        <p className="mx-auto mt-1 max-w-xs text-sm text-muted-foreground">
          Desbloquea IA, WhatsApp avanzado y prioridad en el feed.
        </p>
      </header>

      <section className="space-y-3 px-5 py-5">
        {plans.map((p) => {
          const active = selected === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className={cn(
                "block w-full rounded-3xl border-2 p-5 text-left transition-all ease-out-expo",
                p.highlight
                  ? "border-primary bg-secondary text-secondary-foreground shadow-elevated"
                  : active
                  ? "border-primary bg-card shadow-float"
                  : "border-border bg-card"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  {p.highlight && (
                    <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                      <Sparkles className="h-3 w-3" /> Más popular
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-extrabold">{p.name}</h3>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-extrabold">{p.price}</span>
                    <span className={cn("text-xs", p.highlight ? "opacity-70" : "text-muted-foreground")}>
                      {p.period}
                    </span>
                  </div>
                </div>
                <div
                  className={cn(
                    "grid h-6 w-6 place-items-center rounded-full border-2 transition-colors",
                    active ? "border-primary bg-primary" : p.highlight ? "border-primary-foreground/40" : "border-border"
                  )}
                >
                  {active && <Check className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={3} />}
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className={cn("h-4 w-4 shrink-0", p.highlight ? "text-primary-glow" : "text-primary")} />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </section>

      <div className="px-5 pb-5">
        <button className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl gradient-warm font-display text-base font-bold text-primary-foreground shadow-elevated">
          <Zap className="h-5 w-5" />
          Continuar con {plans.find((p) => p.id === selected)?.name}
        </button>
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Cancela cuando quieras · Pago seguro
        </p>
      </div>
    </AppShell>
  );
};

export default Upgrade;
