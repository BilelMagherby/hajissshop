import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ITEM_MAP, type MenuItem, type TagId } from "@/data/menu";

export type TagFilter = TagId | "all";

export interface CartLine {
  id: string;
  qty: number;
}

interface ToastState {
  id: number;
  message: string;
}

interface AppContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;

  cartOpen: boolean;
  setCartOpen: (value: boolean) => void;

  activeItem: MenuItem | null;
  openItem: (item: MenuItem) => void;
  closeItem: () => void;

  query: string;
  setQuery: (value: string) => void;
  tagFilter: TagFilter;
  setTagFilter: (value: TagFilter) => void;

  toast: ToastState | null;
  notify: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = "jadeel-tray-v1";

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as CartLine[]).filter(
      (line) =>
        line &&
        typeof line.id === "string" &&
        Boolean(ITEM_MAP[line.id]) &&
        typeof line.qty === "number" &&
        line.qty > 0,
    );
  } catch {
    return [];
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<TagFilter>("all");
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage unavailable — cart still works in memory */
    }
  }, [lines]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveItem(null);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const notify = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((line) => line.id === id);
      if (existing) {
        return prev.map((line) =>
          line.id === id ? { ...line, qty: Math.min(99, line.qty + qty) } : line,
        );
      }
      return [...prev, { id, qty: Math.min(99, qty) }];
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, qty: Math.min(99, qty) } : line)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const openItem = useCallback((item: MenuItem) => setActiveItem(item), []);
  const closeItem = useCallback(() => setActiveItem(null), []);

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + (ITEM_MAP[line.id]?.price ?? 0) * line.qty, 0),
    [lines],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      cartOpen,
      setCartOpen,
      activeItem,
      openItem,
      closeItem,
      query,
      setQuery,
      tagFilter,
      setTagFilter,
      toast,
      notify,
    }),
    [
      lines,
      count,
      subtotal,
      add,
      setQty,
      remove,
      clear,
      cartOpen,
      activeItem,
      query,
      tagFilter,
      toast,
      notify,
      openItem,
      closeItem,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within an AppProvider");
  return ctx;
}
