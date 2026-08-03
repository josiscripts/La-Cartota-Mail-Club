import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type CartLine = {
  slug: string;
  titulo: string;
  numero: number;
  precio: number;
  portada: string;
  cantidad: number;
};

type CartContextValue = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "cantidad">) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, cantidad: number) => void;
  clear: () => void;
  count: number;
  total: number;
  hydrated: boolean;
};

const STORAGE_KEY = "lacartota.cart.v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* carrito corrupto: empezamos vacío */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const add = useCallback((line: Omit<CartLine, "cantidad">) => {
    setLines((prev) => {
      const found = prev.find((l) => l.slug === line.slug);
      if (found) {
        return prev.map((l) => (l.slug === line.slug ? { ...l, cantidad: l.cantidad + 1 } : l));
      }
      return [...prev, { ...line, cantidad: 1 }];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, cantidad: number) => {
    setLines((prev) =>
      cantidad <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) => (l.slug === slug ? { ...l, cantidad } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      add,
      remove,
      setQty,
      clear,
      hydrated,
      count: lines.reduce((n, l) => n + l.cantidad, 0),
      total: lines.reduce((n, l) => n + l.cantidad * l.precio, 0),
    }),
    [lines, add, remove, setQty, clear, hydrated],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}