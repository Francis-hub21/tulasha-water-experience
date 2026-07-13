import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Product = {
  id: string;
  name: string;
  size: string;
  price: number;
  description: string;
  image: string;
};

export type CartItem = Product & { quantity: number };

type CartContextValue = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  clear: () => void;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "tulasha_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = (p: Product) =>
    setItems((prev) => {
      const existing = prev.find((i) => i.id === p.id);
      if (existing) return prev.map((i) => (i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { ...p, quantity: 1 }];
    });
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const increment = (id: string) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  const decrement = (id: string) =>
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    );
  const clear = () => setItems([]);
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, increment, decrement, clear, subtotal, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export const PRODUCTS: Product[] = [
  {
    id: "tulasha-500ml",
    name: "Tulasha 500ml",
    size: "500 ml",
    price: 50,
    description: "Perfectly portable. Crisp, refreshing spring water for on-the-go moments.",
    image: "",
  },
  {
    id: "tulasha-1l",
    name: "Tulasha 1 Litre",
    size: "1 L",
    price: 100,
    description: "Everyday hydration, naturally purified through bamboo and volcanic rock.",
    image: "",
  },
  {
    id: "tulasha-5l",
    name: "Tulasha 5 Litre",
    size: "5 L",
    price: 350,
    description: "Family size. Premium spring water for your home, sealed at the source.",
    image: "",
  },
];
