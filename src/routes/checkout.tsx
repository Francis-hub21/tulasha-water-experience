import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, MapPin, Phone, StickyNote, User } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { productImage } from "@/components/tulasha/ProductImage";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [{ title: "Checkout — Tulasha" }, { name: "description", content: "Complete your Tulasha order." }],
  }),
  component: Checkout,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  location: z.string().trim().min(3, "Please provide a delivery location").max(200),
  notes: z.string().trim().max(500).optional(),
});

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const empty = items.length === 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSuccess(true);
    clear();
  };

  if (success) {
    return (
      <section className="gradient-hero flex min-h-[80vh] items-center justify-center px-6 py-16">
        <div className="glass max-w-lg rounded-[2rem] p-12 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-aqua/20 animate-[ripple_2s_ease-out_infinite]">
            <CheckCircle2 className="h-10 w-10 text-royal" />
          </div>
          <h1 className="mt-6 font-display text-4xl text-ocean">Order Placed!</h1>
          <p className="mt-3 text-muted-foreground">
            Thank you for choosing Tulasha. We've received your order and will contact you shortly to confirm delivery.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-crystal">Back to Home</Link>
            <Link to="/products" className="btn-ghost-crystal">Order More</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gradient-hero min-h-screen py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="font-display text-4xl text-ocean md:text-5xl">Checkout</h1>
        <p className="mt-2 text-muted-foreground">Just a few details and we'll bring Tulasha to your door.</p>

        {empty ? (
          <div className="glass mt-12 rounded-3xl p-16 text-center">
            <h2 className="font-display text-2xl text-ocean">Nothing to check out</h2>
            <p className="mt-2 text-sm text-muted-foreground">Add products to your cart first.</p>
            <Link to="/products" className="btn-crystal mt-6 inline-flex">Shop Products</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 md:p-8">
              <div className="grid gap-5">
                <Field icon={<User className="h-4 w-4" />} label="Full Name" name="name" error={errors.name} placeholder="Your full name" />
                <Field icon={<Phone className="h-4 w-4" />} label="Phone Number" name="phone" type="tel" error={errors.phone} placeholder="+254 700 000 000" />
                <Field icon={<MapPin className="h-4 w-4" />} label="Delivery Location" name="location" error={errors.location} placeholder="Estate, town, county" />
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ocean">
                    <StickyNote className="h-4 w-4" /> Additional Notes <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    name="notes"
                    rows={4}
                    placeholder="Landmarks, gate access, preferred time..."
                    className="w-full rounded-2xl border border-input bg-white/60 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
                  />
                </div>
              </div>
              <button type="submit" className="btn-crystal mt-8 flex w-full justify-center">
                Place Order — KSh {subtotal}
              </button>
            </form>

            <aside className="glass h-fit rounded-3xl p-6">
              <h2 className="font-display text-2xl text-ocean">Order Summary</h2>
              <div className="mt-6 flex flex-col gap-3">
                {items.map((i) => (
                  <div key={i.id} className="flex items-center gap-3">
                    <img src={productImage(i.id)} alt="" className="h-14 w-14 shrink-0 object-contain" loading="lazy" width={100} height={100} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ocean">{i.name}</div>
                      <div className="text-xs text-muted-foreground">× {i.quantity}</div>
                    </div>
                    <div className="text-sm font-semibold text-royal">KSh {i.price * i.quantity}</div>
                  </div>
                ))}
              </div>
              <div className="my-6 h-px bg-border" />
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg text-ocean">Total</span>
                <span className="font-display text-2xl text-royal">KSh {subtotal}</span>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                We'll call you to confirm delivery details after your order is placed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function Field({
  icon, label, name, type = "text", error, placeholder,
}: { icon: React.ReactNode; label: string; name: string; type?: string; error?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ocean">{icon}{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-input bg-white/60 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
