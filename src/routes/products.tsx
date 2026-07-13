import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { PRODUCTS, useCart } from "@/lib/cart-context";
import { productImage } from "@/components/tulasha/ProductImage";
import { Bubbles, WaveDivider } from "@/components/tulasha/WaterBackground";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Tulasha Pure Spring Water" },
      { name: "description", content: "Shop Tulasha bottled water: 500ml, 1L, and 5L. Premium spring water delivered." },
    ],
  }),
  component: Products,
});

function Products() {
  const { add } = useCart();
  return (
    <>
      <section className="gradient-hero relative overflow-hidden py-20">
        <Bubbles count={10} />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-aqua">The Collection</p>
          <h1 className="mt-2 font-display text-5xl text-ocean md:text-6xl">Pure spring water, refined.</h1>
          <p className="mt-4 text-lg text-muted-foreground">Every bottle sealed at the source in Kinangop.</p>
        </div>
        <WaveDivider color="white" />
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="glass tilt-3d group relative flex flex-col overflow-hidden rounded-[2rem] p-8"
            >
              <div className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-aqua/25 blur-3xl transition-all group-hover:bg-aqua/40" />
              <div className="relative flex h-72 items-center justify-center">
                <img
                  src={productImage(p.id)}
                  alt={p.name}
                  className="max-h-72 w-auto object-contain drop-shadow-[0_20px_30px_rgba(30,58,138,0.25)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  loading="lazy"
                  width={400}
                  height={500}
                />
              </div>
              <div className="mt-6 flex-1">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl text-ocean">{p.name}</h3>
                  <span className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-ocean">{p.size}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="font-display text-2xl text-royal">KSh {p.price}</div>
                <button
                  className="btn-crystal inline-flex items-center gap-2"
                  onClick={() => {
                    add(p);
                    toast.success(`${p.name} added to cart`);
                  }}
                >
                  <Plus className="h-4 w-4" /> Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
