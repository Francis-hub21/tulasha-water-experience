import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { productImage } from "@/components/tulasha/ProductImage";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [{ title: "Cart — Tulasha" }, { name: "description", content: "Your Tulasha shopping cart." }],
  }),
  component: Cart,
});

function Cart() {
  const { items, increment, decrement, remove, subtotal } = useCart();

  return (
    <section className="gradient-hero min-h-screen py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="font-display text-4xl text-ocean md:text-5xl">Your Cart</h1>
        <p className="mt-2 text-muted-foreground">Review your selection before checkout.</p>

        {items.length === 0 ? (
          <div className="glass mt-12 rounded-3xl p-16 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-aqua" />
            <h2 className="mt-4 font-display text-2xl text-ocean">Your cart is empty</h2>
            <p className="mt-2 text-sm text-muted-foreground">Explore our premium water collection.</p>
            <Link to="/products" className="btn-crystal mt-6 inline-flex">Shop Products</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="flex flex-col gap-4">
              {items.map((i) => (
                <div key={i.id} className="glass flex items-center gap-4 rounded-3xl p-4 sm:p-6">
                  <img src={productImage(i.id)} alt={i.name} className="h-24 w-24 shrink-0 object-contain" loading="lazy" width={200} height={200} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg text-ocean sm:text-xl">{i.name}</h3>
                    <p className="text-xs text-muted-foreground">{i.size}</p>
                    <div className="mt-1 font-display text-lg text-royal">KSh {i.price * i.quantity}</div>
                  </div>
                  <div className="glass flex shrink-0 items-center gap-1 rounded-full p-1">
                    <button className="flex h-8 w-8 items-center justify-center rounded-full text-ocean transition-colors hover:bg-white" onClick={() => decrement(i.id)} aria-label="Decrease">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-ocean">{i.quantity}</span>
                    <button className="flex h-8 w-8 items-center justify-center rounded-full text-ocean transition-colors hover:bg-white" onClick={() => increment(i.id)} aria-label="Increase">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-destructive transition-colors hover:bg-destructive/10" onClick={() => remove(i.id)} aria-label="Remove">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <aside className="glass sticky top-24 h-fit rounded-3xl p-6">
              <h2 className="font-display text-2xl text-ocean">Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-ocean">KSh {subtotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span className="text-ocean">Calculated at checkout</span>
                </div>
                <div className="my-4 h-px bg-border" />
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-lg text-ocean">Total</span>
                  <span className="font-display text-2xl text-royal">KSh {subtotal}</span>
                </div>
              </div>
              <Link to="/checkout" className="btn-crystal mt-6 flex justify-center">
                Proceed to Checkout
              </Link>
              <Link to="/products" className="btn-ghost-crystal mt-3 flex justify-center">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
