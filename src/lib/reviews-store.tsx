import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Review = {
  id: string;
  name: string;
  rating: number;
  message: string;
  date: string;
};

const seed: Review[] = [
  { id: "r1", name: "Amina W.", rating: 5, message: "The cleanest, crispest water I've tasted in Nairobi. Tulasha is my daily go-to.", date: "2025-08-12" },
  { id: "r2", name: "Kevin O.", rating: 5, message: "Delivery was quick and the bottles feel truly premium. You can taste the difference.", date: "2025-09-04" },
  { id: "r3", name: "Priya S.", rating: 4, message: "Love the design and the story behind the spring. My whole family switched.", date: "2025-10-19" },
  { id: "r4", name: "James M.", rating: 5, message: "From Aberdare to my table — pure, mineral-rich, refreshing. Highly recommend.", date: "2025-11-02" },
];

type Ctx = { reviews: Review[]; add: (r: Omit<Review, "id" | "date">) => void };
const ReviewsContext = createContext<Ctx | null>(null);
const KEY = "tulasha_reviews_v1";

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(seed);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setReviews(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(reviews));
  }, [reviews, hydrated]);

  const add: Ctx["add"] = (r) =>
    setReviews((prev) => [
      { ...r, id: `r_${Date.now()}`, date: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);

  return <ReviewsContext.Provider value={{ reviews, add }}>{children}</ReviewsContext.Provider>;
}

export function useReviews() {
  const ctx = useContext(ReviewsContext);
  if (!ctx) throw new Error("useReviews must be used within ReviewsProvider");
  return ctx;
}
