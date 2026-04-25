import { ArrowLeft, Camera, Sparkles, Video } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";

const Field = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">{label}</span>
    <input
      {...props}
      className="h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors focus:border-primary"
    />
  </label>
);

const PostListing = () => {
  const navigate = useNavigate();
  const [desc, setDesc] = useState("");
  const [generating, setGenerating] = useState(false);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      setDesc(
        "Vendo Honda Civic 2020 en excelente estado. Único dueño, servicios al día en agencia, llantas seminuevas. Interior impecable, sin choques. Ideal para quien busca un sedán confiable y económico en consumo. Documentos en regla, factura original."
      );
      setGenerating(false);
    }, 900);
  };

  return (
    <AppShell>
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-background/90 px-5 pb-3 pt-6 backdrop-blur-xl">
        <button onClick={() => navigate(-1)} className="grid h-10 w-10 place-items-center rounded-full bg-muted">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-display text-2xl font-extrabold leading-none">Publicar auto</h1>
          <p className="text-xs text-muted-foreground">Tu anuncio estará listo en 2 minutos</p>
        </div>
      </header>

      <div className="space-y-5 px-5 py-4">
        {/* Media */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-muted-foreground">Fotos y video</span>
          <div className="grid grid-cols-3 gap-2">
            <button className="aspect-square rounded-2xl border-2 border-dashed border-border bg-muted/50 p-2 text-center text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Camera className="mx-auto mb-1 h-6 w-6" />
              <span className="text-[10px] font-semibold">Agregar foto</span>
            </button>
            <button className="aspect-square rounded-2xl border-2 border-dashed border-border bg-muted/50 p-2 text-center text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Video className="mx-auto mb-1 h-6 w-6" />
              <span className="text-[10px] font-semibold">Video corto</span>
            </button>
          </div>
        </div>

        <Field label="Marca" placeholder="Honda, Toyota, VW..." />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Modelo" placeholder="Civic" />
          <Field label="Año" type="number" placeholder="2020" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Precio MXN" type="number" placeholder="289000" />
          <Field label="Kilometraje" type="number" placeholder="42000" />
        </div>
        <Field label="Ubicación" placeholder="CDMX, Roma Norte" />

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Descripción</span>
            <button
              onClick={generate}
              disabled={generating}
              className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary disabled:opacity-60"
            >
              <Sparkles className="h-3 w-3" />
              {generating ? "Generando..." : "Generar con IA"}
            </button>
          </div>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={5}
            placeholder="Describe el estado, equipamiento y mantenimiento..."
            className="w-full rounded-2xl border border-border bg-card p-4 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>

        <div className="rounded-2xl border border-whatsapp/30 bg-whatsapp/5 p-4">
          <div className="text-[11px] font-bold uppercase tracking-widest text-whatsapp">WhatsApp</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Verifica tu número para recibir leads directo a WhatsApp y obtener tu insignia de Vendedor Verificado.
          </p>
          <Field label="" placeholder="+52 55 1234 5678" />
        </div>

        <button className="h-14 w-full rounded-2xl gradient-warm font-display text-base font-bold text-primary-foreground shadow-elevated transition-transform active:scale-[0.98]">
          Publicar gratis
        </button>
      </div>
    </AppShell>
  );
};

export default PostListing;
