import type { ReactNode } from "react";
import { useState } from "react";
import { Minus, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function RetroWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const [minimizado, setMinimizado] = useState(false);
  const [cerrado, setCerrado] = useState(false);

  if (cerrado) {
    return (
      <div className={cn("rounded-sm border border-ink/30 bg-paper-deep/60 p-3", className)}>
        <button
          type="button"
          onClick={() => setCerrado(false)}
          className="hand text-lg text-wine underline"
        >
          Volver a abrir «{title}»
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-sm border-2 border-ink bg-card shadow-[4px_4px_0_var(--ink)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-2 py-1">
        <span className="truncate font-display text-sm text-ink-foreground">{title}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={minimizado ? "Restaurar ventana" : "Minimizar ventana"}
            onClick={() => setMinimizado((v) => !v)}
            className="grid h-5 w-5 place-items-center border border-ink bg-paper-deep text-ink hover:bg-blush"
          >
            {minimizado ? <Square className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
          </button>
          <button
            type="button"
            aria-label="Cerrar ventana"
            onClick={() => setCerrado(true)}
            className="grid h-5 w-5 place-items-center border border-ink bg-paper-deep text-ink hover:bg-blush"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
      {!minimizado && <div className="p-4">{children}</div>}
    </div>
  );
}