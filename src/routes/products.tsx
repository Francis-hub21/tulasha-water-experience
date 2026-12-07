import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Droplets, Minus, Plus, RefreshCw } from "lucide-react";
import { PRODUCTS, useCart, type Product } from "@/lib/cart-context";
import { productImage } from "@/components/tulasha/ProductImage";
import { Bubbles, WaveDivider } from "@/components/tulasha/WaterBackground";
import { Reveal } from "@/components/tulasha/Reveal";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Prices — Tulasha Pure Spring Water" },
      {
        name: "description",
        content:
          "Shop Tulasha bottled water in 1L, 1.5L, 5L, 10L and 18.9L, plus 18.9L & 10L refills. Fresh from the Aberdare spring.",
      },
    ],
  }),
  component: Products,
});

function ProductCard({ p, index }: { p: Product; index: number }) {
  const { items, add, increment, decrement } = useCart();
  const cartItem = items.find((item) => item.id === p.id);
  const qty = cartItem?.quantity ?? 0;

  return (
    <Reveal
      as="article"
      delay={index * 80}
      className="glass tilt-3d group relative flex flex-col overflow-hidden rounded-[2rem] p-8"
    >
      <div className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-aqua/25 blur-3xl transition-all group-hover:bg-aqua/40" />
      <div className="relative flex h-64 items-center justify-center">
        <img
          src={productImage(p.id)}
          alt={p.name}
          className="max-h-64 w-auto object-contain drop-shadow-[0_20px_30px_rgba(30,58,138,0.25)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
          loading="lazy"
          width={400}
          height={500}
        />
      </div>
      <div className="mt-6 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl text-ocean">{p.name}</h3>
          <span className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-ocean">
            {p.size}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <div>
          <div className="font-display text-2xl text-royal">KSh {p.price}</div>
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
            {p.unit}
          </div>
        </div>

        {qty === 0 ? (
          <button
            type="button"
            className="btn-crystal inline-flex items-center gap-2"
            onClick={() => {
              add(p);
              toast.success(`${p.name} added to cart`);
            }}
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white/90 px-2 py-1.5 shadow-sm">
            <button
              type="button"
              aria-label={`Decrease ${p.name} quantity`}
              onClick={() => decrement(p.id)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-ice text-ocean transition-colors hover:bg-royal hover:text-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2rem] text-center font-display text-base font-semibold text-ocean">
              {qty}
            </span>
            <button
              type="button"
              aria-label={`Increase ${p.name} quantity`}
              onClick={() => increment(p.id)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-royal text-white transition-colors hover:bg-ocean"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Products() {
  const bottled = PRODUCTS.filter((p) => p.category === "bottled");
  const refill = PRODUCTS.filter((p) => p.category === "refill");

  return (
    <>
      <section className="gradient-hero relative overflow-hidden py-24">
        <Bubbles count={12} />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-aqua hero-drop">
            The Collection
          </p>
          <h1 className="mt-2 font-display text-5xl text-ocean md:text-6xl">
            <span className="word-rise" style={{ animationDelay: "0.05s" }}>Pure&nbsp;</span>
            <span className="word-rise text-gradient-royal" style={{ animationDelay: "0.2s" }}>spring water</span>
            <span className="word-rise" style={{ animationDelay: "0.35s" }}>,&nbsp;refined.</span>
          </h1>
          <Reveal delay={200}>
            <p className="mt-6 text-lg text-muted-foreground">
              Every bottle sealed at the source in Kinangop. Choose your size — or refill and save.
            </p>
          </Reveal>
        </div>
        <WaveDivider color="white" />
      </section>

      {/* BOTTLED */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-10 flex items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-aqua">
                <Droplets className="h-4 w-4" />
                <p className="text-xs uppercase tracking-[0.3em]">Bottled Range</p>
              </div>
              <h2 className="mt-2 font-display text-4xl text-ocean md:text-5xl">
                Packaging Sizes
              </h2>
            </div>
            <p className="hidden max-w-sm text-sm text-muted-foreground md:block">
              Prices below are per pack (or per piece for larger sizes). Bulk &amp; wholesale rates available on request.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bottled.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </div>

          {/* Price sheet */}
          <Reveal className="mt-16 overflow-hidden rounded-3xl border border-ice bg-ice/50">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/60 text-ocean">
                <tr>
                  <th className="px-6 py-4 font-display text-base">Packaging Size</th>
                  <th className="px-6 py-4 font-display text-base">Unit</th>
                  <th className="px-6 py-4 text-right font-display text-base">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/70">
                {bottled.map((p) => (
                  <tr key={p.id} className="text-ocean/90 transition-colors hover:bg-white/60">
                    <td className="px-6 py-4 font-medium">{p.size}</td>
                    <td className="px-6 py-4 capitalize text-muted-foreground">{p.unit}</td>
                    <td className="px-6 py-4 text-right font-display text-lg text-royal">
                      KSh {p.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* REFILL */}
      <section className="relative overflow-hidden bg-ice py-20">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-aqua/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-10">
            <div className="flex items-center gap-2 text-aqua">
              <RefreshCw className="h-4 w-4" />
              <p className="text-xs uppercase tracking-[0.3em]">Refill Service</p>
            </div>
            <h2 className="mt-2 font-display text-4xl text-ocean md:text-5xl">
              Bring back your bottle. Save more.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Refill your dispenser or 10L bottle with the same premium Tulasha spring water — kinder on your wallet and on the planet.
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {refill.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </div>

          <Reveal className="mt-12 overflow-hidden rounded-3xl border border-white/70 bg-white/70">
            <table className="w-full text-left text-sm">
              <thead className="text-ocean">
                <tr>
                  <th className="px-6 py-4 font-display text-base">Refill Size</th>
                  <th className="px-6 py-4 text-right font-display text-base">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice">
                {refill.map((p) => (
                  <tr key={p.id} className="text-ocean/90 transition-colors hover:bg-ice/60">
                    <td className="px-6 py-4 font-medium">{p.size}</td>
                    <td className="px-6 py-4 text-right font-display text-lg text-royal">
                      KSh {p.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
    </>
  );
}
