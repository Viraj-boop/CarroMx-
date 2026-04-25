import { NavLink } from "react-router-dom";
import { Home, Heart, Plus, LayoutDashboard, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", icon: Home, label: "Inicio" },
  { to: "/favorites", icon: Heart, label: "Guardados" },
  { to: "/post", icon: Plus, label: "Publicar", primary: true },
  { to: "/dashboard", icon: LayoutDashboard, label: "Panel" },
  { to: "/upgrade", icon: User, label: "Cuenta" },
];

export const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
    <div className="mx-auto flex max-w-md items-end justify-around px-2 py-2">
      {items.map(({ to, icon: Icon, label, primary }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 text-[10px] font-medium transition-all ease-out-expo duration-300",
              primary && "-translate-y-3",
              isActive && !primary && "text-primary",
              !isActive && !primary && "text-muted-foreground"
            )
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={cn(
                  "grid place-items-center rounded-2xl transition-all",
                  primary
                    ? "h-14 w-14 gradient-warm text-primary-foreground shadow-elevated"
                    : "h-9 w-9",
                  isActive && !primary && "bg-primary/10"
                )}
              >
                <Icon className={cn(primary ? "h-6 w-6" : "h-5 w-5")} strokeWidth={2.2} />
              </span>
              <span className={cn(primary && "text-foreground")}>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </div>
  </nav>
);
