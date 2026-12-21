import { createContext, useContext, useState, type ReactNode } from "react";

type Favourites = { ids: string[]; toggle: (id: string) => void };
const FavouritesContext = createContext<Favourites | null>(null);

export function useFavourites() {
  const value = useContext(FavouritesContext);
  if (!value) throw new Error("FavouritesProvider is missing");
  return value;
}

const storageKey = "poshsaaz.favourites";
export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });
  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter(v => v !== id) : [...ids, id];
    setIds(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Keep the selection in memory when browser storage is unavailable. */
    }
  }
  return (
    <FavouritesContext.Provider value={{ ids, toggle }}>
      {children}
    </FavouritesContext.Provider>
  );
}
