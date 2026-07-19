import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ProductCategory = "bottled" | "refill";

export type Product = {
  id: string;
  name: string;
  size: string;
  price: number;
  unit: string;
  category: ProductCategory;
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
const STORAGE_KEY = "tulasha_cart_v2";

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
  // BOTTLED — packs & pieces
  {
    id: "tulasha-350ml",
    name: "Tulasha 350ml",
    size: "350 ml",
    price: 350,
    unit: "per pack",
    category: "bottled",
    description: "Pocket-sized purity — perfect for meetings, kids' lunches and travel.",
    image: "",
  },
  {
    id: "tulasha-500ml",
    name: "Tulasha 500ml",
    size: "500 ml",
    price: 400,
    unit: "per pack",
    category: "bottled",
    description: "Perfectly portable. Crisp spring water for on-the-go moments.",
    image: "",
  },
  {
    id: "tulasha-1l",
    name: "Tulasha 1 Litre",
    size: "1 L",
    price: 400,
    unit: "per pack",
    category: "bottled",
    description: "Everyday hydration, naturally purified through bamboo and volcanic rock.",
    image: "",
  },
  {
    id: "tulasha-1.5l",
    name: "Tulasha 1.5 Litre",
    size: "1.5 L",
    price: 500,
    unit: "per pack",
    category: "bottled",
    description: "The desk companion — more sips, same crystalline taste.",
    image: "",
  },
  {
    id: "tulasha-5l",
    name: "Tulasha 5 Litre",
    size: "5 L",
    price: 450,
    unit: "per pack",
    category: "bottled",
    description: "Family size. Premium spring water for your home, sealed at the source.",
    image: "",
  },
  {
    id: "tulasha-10l",
    name: "Tulasha 10 Litre",
    size: "10 L",
    price: 250,
    unit: "per piece",
    category: "bottled",
    description: "The home & office essential — pure spring water in a value size.",
    image: "",
  },
  {
    id: "tulasha-18.9l",
    name: "Tulasha 18.9 Litre",
    size: "18.9 L",
    price: 700,
    unit: "per piece",
    category: "bottled",
    description: "Premium dispenser bottle — 18.9L of pure Aberdare spring water for home & office.",
    image: "",
  },
  {
    id: "tulasha-20l",
    name: "Tulasha 20 Litre",
    size: "20 L",
    price: 500,
    unit: "per piece",
    category: "bottled",
    description: "Bulk purity for households and businesses that never run dry.",
    image: "",
  },
  // REFILL
  {
    id: "refill-18-9l",
    name: "Refill 18.9 Litres",
    size: "18.9 L",
    price: 200,
    unit: "refill",
    category: "refill",
    description: "Bring back your dispenser bottle — we'll fill it with pure Tulasha spring water.",
    image: "",
  },
  {
    id: "refill-10l",
    name: "Refill 10 Litres",
    size: "10 L",
    price: 100,
    unit: "refill",
    category: "refill",
    description: "Eco-friendly, wallet-friendly. Refill your empty 10L bottle.",
    image: "",
  },
];
