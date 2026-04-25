import { Eye, MessageCircle, Sparkles, TrendingUp, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { cars, formatMXN } from "@/data/cars";

const stats = [
  { label: "Visitas hoy", value: "247", icon: Eye, change: "+18%" },
  { label: "Leads", value: "12", icon: MessageCircle, change: "+5" },
  { label: "Ratio venta", value: "8.2%", icon: TrendingUp, change: "+2.1%" },
];

const leads = [
  { name: "Juan P.", car: "Honda Civic 2020", time: "Hace 5 min", msg: "¿Sigue disponible?", new: true },
  { name: "Ana R.", car: "Honda Civic 2020", time: "Hace 1 h", msg: "¿Acepta cambio por mi auto?", new: true },
  { name: "Luis G.", car: "VW Jetta GLI", time: "Hace 3 h", msg: "Quiero agendar prueba de manejo", new: false },
];

const Dashboard = () => {
  const myListings = cars.slice(0, 2);
  return (
    <AppShell>
      <header className="px-5 pb-2 pt-6">
        <div className="text-xs font-medium text-muted-foreground">Panel del vendedor</div>
        <h1 className="font-display text-3xl font-extrabold">Hola, Carlos 👋</h1>
      </header>

      {/* Stats */}
      <section className="px-5 py-4">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-card p-3 shadow-card">
              <s.icon className="mb-2 h-4 w-4 text-primary" />
              <div className="font-display text-xl font-extrabold leading-none">{s.value}</div>
              <div className="mt-1 text-[10px] text-muted-foreground">{s.label}</div>
              <div className="mt-1 text-[10px] font-semibold text-whatsapp">{s.change}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AI assistant card */}
      <div className="mx-5 mb-5 rounded-3xl bg-secondary p-5 text-secondary-foreground shadow-elevated">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-glow">
          <Sparkles className="h-3 w-3" /> Asistente IA
        </div>
        <h2 className="font-display text-xl font-bold leading-tight">
          Tienes 2 mensajes sin responder
        </h2>
        <p className="mt-1 text-sm opacity-80">La IA puede sugerir respuestas personalizadas en segundos.</p>
        <button className="mt-3 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
          Ver sugerencias
        </button>
      </div>

      {/* Leads */}
      <section className="px-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h3 className="font-display text-xl font-bold">Leads recientes</h3>
          <Link to="#" className="text-xs font-semibold text-primary">Ver todos</Link>
        </div>
        <div className="space-y-2">
          {leads.map((l, i) => (
            <div key={i} className="flex items-start gap-3 rounded-2xl bg-card p-4 shadow-card">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-muted font-display font-bold">
                {l.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-[10px] text-muted-foreground">{l.time}</span>
                </div>
                <div className="text-[11px] text-muted-foreground">{l.car}</div>
                <p className="mt-1 truncate text-sm">{l.msg}</p>
              </div>
              {l.new && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
            </div>
          ))}
        </div>
      </section>

      {/* My listings */}
      <section className="mt-7 px-5">
        <div className="mb-3 flex items-baseline justify-between">
          <h3 className="font-display text-xl font-bold">Mis publicaciones</h3>
          <Link to="/post" className="text-xs font-semibold text-primary">+ Nueva</Link>
        </div>
        <div className="space-y-3">
          {myListings.map((c) => (
            <div key={c.id} className="flex gap-3 rounded-2xl bg-card p-3 shadow-card">
              <img src={c.image} alt={c.model} className="h-20 w-20 shrink-0 rounded-xl object-cover" loading="lazy" />
              <div className="min-w-0 flex-1">
                <div className="truncate font-display font-bold">{c.brand} {c.model}</div>
                <div className="text-sm font-bold text-primary">{formatMXN(c.price)}</div>
                <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" />{Math.floor(Math.random() * 500)}</span>
                  <span className="inline-flex items-center gap-1"><MessageCircle className="h-3 w-3" />{Math.floor(Math.random() * 20)}</span>
                </div>
                <button className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent/20 px-2.5 py-1 text-[10px] font-bold text-accent-foreground">
                  <Zap className="h-3 w-3" /> Destacar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
};

export default Dashboard;
