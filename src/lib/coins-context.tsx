import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Tulasha Coins — loyalty rewards.
 * Earn 1 coin for every KSh 50 spent.
 * Discount tier % DECREASES as your coin balance grows (loyalty saturation):
 *   Bronze   (0–99)     → 15% off
 *   Silver   (100–299)  → 10% off
 *   Gold     (300–599)  →  7% off
 *   Platinum (600+)     →  5% off
 * Redeeming discount spends coins (10 coins per KSh 1 of discount, min 20 coins).
 */

export type Tier = {
  name: "Bronze" | "Silver" | "Gold" | "Platinum";
  discountPct: number;
  min: number;
  max: number | null;
  color: string;
};

export const TIERS: Tier[] = [
  { name: "Bronze",   discountPct: 15, min: 0,   max: 99,  color: "#b45309" },
  { name: "Silver",   discountPct: 10, min: 100, max: 299, color: "#64748b" },
  { name: "Gold",     discountPct: 7,  min: 300, max: 599, color: "#ca8a04" },
  { name: "Platinum", discountPct: 5,  min: 600, max: null, color: "#0369a1" },
];

export function tierFor(coins: number): Tier {
  return TIERS.find((t) => coins >= t.min && (t.max === null || coins <= t.max))!;
}

const COINS_PER_KSH = 1 / 50;     // earn 1 coin per KSh 50 spent
const COINS_PER_KSH_DISCOUNT = 10; // spend 10 coins for KSh 1 off
const MIN_REDEEM_COINS = 20;

type CoinsContextValue = {
  coins: number;
  tier: Tier;
  earn: (kshSpent: number) => number;
  redeemMax: (subtotal: number) => { discount: number; coinsUsed: number };
  spend: (coinsUsed: number) => void;
  reset: () => void;
};

const CoinsContext = createContext<CoinsContextValue | null>(null);
const STORAGE_KEY = "tulasha_coins_v1";

export function CoinsProvider({ children }: { children: ReactNode }) {
  const [coins, setCoins] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCoins(Math.max(0, Math.floor(Number(JSON.parse(raw)) || 0)));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(coins));
  }, [coins, hydrated]);

  const earn = (kshSpent: number) => {
    const earned = Math.floor(kshSpent * COINS_PER_KSH);
    if (earned > 0) setCoins((c) => c + earned);
    return earned;
  };

  const redeemMax = (subtotal: number) => {
    const tier = tierFor(coins);
    const capByTier = Math.floor((subtotal * tier.discountPct) / 100);
    const capByCoins = Math.floor(coins / COINS_PER_KSH_DISCOUNT);
    const discount = Math.max(0, Math.min(capByTier, capByCoins));
    if (coins < MIN_REDEEM_COINS || discount <= 0) return { discount: 0, coinsUsed: 0 };
    return { discount, coinsUsed: discount * COINS_PER_KSH_DISCOUNT };
  };

  const spend = (coinsUsed: number) =>
    setCoins((c) => Math.max(0, c - Math.floor(coinsUsed)));

  const reset = () => setCoins(0);

  return (
    <CoinsContext.Provider value={{ coins, tier: tierFor(coins), earn, redeemMax, spend, reset }}>
      {children}
    </CoinsContext.Provider>
  );
}

export function useCoins() {
  const ctx = useContext(CoinsContext);
  if (!ctx) throw new Error("useCoins must be used within CoinsProvider");
  return ctx;
}
