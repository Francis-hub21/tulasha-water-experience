import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import {
  CheckCircle2,
  Coins,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  StickyNote,
  User,
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useCoins, TIERS } from "@/lib/coins-context";
import { productImage } from "@/components/tulasha/ProductImage";
import { toast } from "sonner";
import { sendForm } from "@/lib/send-form";
import mpesaLogo from "@/assets/mpesa-logo.png.asset.json";
import cardLogo from "@/assets/mastercard-logo.png.asset.json";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Tulasha" },
      { name: "description", content: "Complete your Tulasha order." },
    ],
  }),
  component: Checkout,
});

const MPESA_TILL = "0725955393";
const WHATSAPP_NUMBER = "254725955393";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  location: z.string().trim().min(3, "Please provide a delivery location").max(200),
  notes: z.string().trim().max(500).optional(),
});

type PayMethod = "mpesa" | "card" | "cod";

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { coins, tier, earn, redeemMax, spend } = useCoins();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<{ earned: number; used: number; paid: number } | null>(null);
  const [method, setMethod] = useState<PayMethod>("mpesa");
  const [useCoinsDiscount, setUseCoinsDiscount] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");

  const empty = items.length === 0;
  const { discount, coinsUsed } = useCoinsDiscount
    ? redeemMax(subtotal)
    : { discount: 0, coinsUsed: 0 };
  const total = Math.max(0, subtotal - discount);

  const methodLabel: Record<PayMethod, string> = {
    mpesa: "M-Pesa",
    card: "Credit Card",
    cod: "Pay on Delivery",
  };
  const handleWhatsAppOrder = () => {
    const itemsList = items
      .map((i) => `• ${i.name} (${i.size}) × ${i.quantity} — KSh ${i.price * i.quantity}`)
      .join("\n");

    const message = [
      "*New Tulasha Pure Spring Water Order*",
      "",
      "*Items:*",
      itemsList,
      "",
      `*Subtotal:* KSh ${subtotal}`,
      discount > 0 ? `*Coins Discount:* − KSh ${discount}` : null,
      `*Total:* KSh ${total}`,
      `*Payment Method:* ${methodLabel[method]}`,
      "",
      "*Customer Details:*",
      `Name: ${customerName || "Not provided"}`,
      `Phone: ${customerPhone || "Not provided"}`,
      `Delivery Location: ${deliveryLocation || "Not provided"}`,
      deliveryNotes ? `Notes: ${deliveryNotes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      name: customerName,
      phone: customerPhone,
      location: deliveryLocation,
      notes: deliveryNotes,
    };
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const itemsList = items
        .map((i) => `• ${i.name} (${i.size}) × ${i.quantity} — KSh ${i.price * i.quantity}`)
        .join("\n");
      await sendForm(`New Tulasha order — KSh ${total}`, {
        Name: result.data.name,
        Phone: result.data.phone,
        "Delivery Address": result.data.location,
        Notes: result.data.notes || "—",
        "Payment Method": methodLabel[method],
        Items: itemsList,
        Subtotal: `KSh ${subtotal}`,
        Discount: discount > 0 ? `− KSh ${discount}` : "—",
        Total: `KSh ${total}`,
      });
      if (coinsUsed > 0) spend(coinsUsed);
      const earned = earn(total);
      setSuccess({ earned, used: coinsUsed, paid: total });
      clear();
    } catch {
      toast.error("Could not place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  if (success) {
    return (
      <section className="gradient-hero flex min-h-[80vh] items-center justify-center px-6 py-16">
        <div className="glass max-w-lg rounded-[2rem] p-12 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-aqua/20 animate-[ripple_2s_ease-out_infinite]">
            <CheckCircle2 className="h-10 w-10 text-royal" />
          </div>
          <h1 className="mt-6 font-display text-4xl text-ocean">Thank you!</h1>
          <p className="mt-3 text-muted-foreground">
            Your order has been received. We will contact you shortly to confirm delivery.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-ice p-4">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Paid</div>
              <div className="font-display text-2xl text-royal">KSh {success.paid}</div>
            </div>
            <div className="rounded-2xl bg-ice p-4">
              <div className="flex items-center justify-center gap-1 text-xs uppercase tracking-widest text-muted-foreground">
                <Coins className="h-3 w-3" /> Coins earned
              </div>
              <div className="font-display text-2xl text-royal">+{success.earned}</div>
            </div>
          </div>
          {success.used > 0 && (
            <p className="mt-3 text-xs text-muted-foreground">
              Redeemed {success.used} coins for KSh {subtotal - success.paid} off.
            </p>
          )}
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
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 md:p-8">
              <div className="grid gap-5">
                <Field
                  icon={<User className="h-4 w-4" />}
                  label="Full Name"
                  name="name"
                  value={customerName}
                  onChange={setCustomerName}
                  error={errors.name}
                  placeholder="Your full name"
                />
                <Field
                  icon={<Phone className="h-4 w-4" />}
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={customerPhone}
                  onChange={setCustomerPhone}
                  error={errors.phone}
                  placeholder="+254 700 000 000"
                />
                <Field
                  icon={<MapPin className="h-4 w-4" />}
                  label="Delivery Location"
                  name="location"
                  value={deliveryLocation}
                  onChange={setDeliveryLocation}
                  error={errors.location}
                  placeholder="Estate, town, county (e.g., Naivasha, Kinangop, Nairobi)"
                />
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ocean">
                    <StickyNote className="h-4 w-4" /> Additional Notes{" "}
                    <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="Landmarks, gate access, preferred time..."
                    className="w-full rounded-2xl border border-input bg-white/60 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
                  />
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-display text-xl text-ocean">Payment Method</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <PayOption
                    active={method === "mpesa"}
                    onClick={() => setMethod("mpesa")}
                    logo={mpesaLogo.url}
                    label="M-Pesa"
                    hint="Kenya"
                  />
                  <PayOption
                    active={method === "card"}
                    onClick={() => setMethod("card")}
                    logo={cardLogo.url}
                    label="Credit Card"
                    hint="Visa / Mastercard"
                  />
                  <button
                    type="button"
                    onClick={() => setMethod("cod")}
                    className={`group flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-all ${
                      method === "cod"
                        ? "border-royal bg-white shadow-crystal"
                        : "border-ice bg-white/60 hover:border-aqua"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-aqua/20 to-royal/20 ${
                        method === "cod" ? "shadow-crystal" : ""
                      }`}
                    >
                      <span className="text-2xl">💵</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ocean">Pay on Delivery</div>
                    <div className="text-[11px] text-muted-foreground">Cash on arrival</div>
                  </button>
                </div>

                <div className="mt-5 rounded-2xl border border-ice bg-white/70 p-5 text-sm text-ocean/90">
                  {method === "mpesa" && (
                    <div className="space-y-2">
                      <p className="font-medium text-ocean">Pay via M-Pesa</p>
                      <ol className="ml-4 list-decimal space-y-1 text-muted-foreground">
                        <li>Go to <b>M-PESA → Send Money</b>.</li>
                        <li>
                          Enter number{" "}
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(MPESA_TILL);
                              toast.success("M-Pesa number copied");
                            }}
                            className="rounded-full bg-royal px-3 py-1 font-mono text-xs text-white hover:opacity-90"
                          >
                            {MPESA_TILL} · copy
                          </button>
                        </li>
                        <li>Amount: <span className="font-display text-royal">KSh {total}</span></li>
                        <li>Use your order phone as reference, then place order.</li>
                      </ol>
                    </div>
                  )}
                  {method === "card" && (
                    <div className="grid gap-3">
                      <p className="font-medium text-ocean">Card Details</p>
                      <input
                        placeholder="Card number"
                        inputMode="numeric"
                        className="rounded-xl border border-input bg-white/80 px-3 py-2 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          placeholder="MM / YY"
                          className="rounded-xl border border-input bg-white/80 px-3 py-2 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
                        />
                        <input
                          placeholder="CVC"
                          inputMode="numeric"
                          className="rounded-xl border border-input bg-white/80 px-3 py-2 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">Processed securely. We never store card details.</p>
                    </div>
                  )}
                  {method === "cod" && (
                    <div className="space-y-2">
                      <p className="font-medium text-ocean">Pay on Delivery</p>
                      <p className="text-muted-foreground">
                        Pay <span className="font-display text-royal">KSh {total}</span> in cash to our delivery rider upon arrival. Please have exact change ready when possible.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-crystal flex flex-1 items-center justify-center disabled:opacity-70"
                >
                  {submitting ? "Placing order..." : `Place Order — KSh ${total}`}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order via WhatsApp
                </button>
              </div>
            </form>
            <aside className="flex flex-col gap-6">
              <div className="glass rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="gradient-crystal flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-crystal">
                      <Coins className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">Tulasha Coins</div>
                      <div className="font-display text-2xl text-royal">{coins}</div>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white shadow"
                    style={{ background: tier.color }}
                  >
                    {tier.name} · {tier.discountPct}%
                  </span>
                </div>

                <div className="mt-4 text-xs text-muted-foreground">
                  Loyalty saturation: higher balance, smaller discount rate.
                </div>
                <div className="mt-3 grid grid-cols-4 gap-1 text-center text-[10px]">
                  {TIERS.map((t) => (
                    <div
                      key={t.name}
                      className={`rounded-lg px-1 py-1 ${
                        t.name === tier.name ? "bg-royal text-white" : "bg-ice text-ocean/70"
                      }`}
                    >
                      <div className="font-semibold">{t.name}</div>
                      <div>{t.discountPct}%</div>
                    </div>
                  ))}
                </div>
                {discount > 0 || coinsUsed > 0 ? (
                  <label className="mt-4 flex items-start gap-3 rounded-2xl bg-ice p-3 text-sm">
                    <input
                      type="checkbox"
                      checked={useCoinsDiscount}
                      onChange={(e) => setUseCoinsDiscount(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-royal"
                    />
                    <div>
                      <div className="font-medium text-ocean">Redeem {coinsUsed} coins for KSh {discount} off</div>
                      <div className="text-xs text-muted-foreground">Applied at {tier.discountPct}% tier cap.</div>
                    </div>
                  </label>
                ) : (
                  <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3 text-aqua" />
                    Earn 1 coin per KSh 50 spent. Redeem from 20 coins.
                  </p>
                )}
              </div>

              <div className="glass h-fit rounded-3xl p-6">
                <h2 className="font-display text-2xl text-ocean">Order Summary</h2>
                <div className="mt-6 flex flex-col gap-3">
                  {items.map((i) => (
                    <div key={i.id} className="flex items-center gap-3">
                      <img
                        src={productImage(i.id)}
                        alt=""
                        className="h-14 w-14 shrink-0 object-contain"
                        loading="lazy"
                        width={100}
                        height={100}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-ocean">{i.name}</div>
                        <div className="text-xs text-muted-foreground">× {i.quantity}</div>
                      </div>
                      <div className="text-sm font-semibold text-royal">KSh {i.price * i.quantity}</div>
                    </div>
                  ))}
                </div>
                <div className="my-5 h-px bg-border" />
                <div className="space-y-1 text-sm">
                  <Row label="Subtotal" value={`KSh ${subtotal}`} />
                  {discount > 0 && (
                    <Row label={`Coins discount (${tier.discountPct}%)`} value={`− KSh ${discount}`} accent />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-display text-lg text-ocean">Total</span>
                  <span className="font-display text-2xl text-royal">KSh {total}</span>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  You'll earn <b>{Math.floor(total / 50)}</b> coins on this order.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "font-medium text-royal" : "text-ocean"}>{value}</span>
    </div>
  );
}

function PayOption({
  active,
  onClick,
  logo,
  label,
  hint,
}: {
  active: boolean;
  onClick: () => void;
  logo: string;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-all ${
        active
          ? "border-royal bg-white shadow-crystal"
          : "border-ice bg-white/60 hover:border-aqua"
      }`}
    >
      <div
        className={`flex h-12 w-16 items-center justify-center rounded-xl bg-white p-1.5 ${
          active ? "shadow-crystal" : ""
        }`}
      >
        <img src={logo} alt={label} className="max-h-full max-w-full object-contain" />
      </div>
      <div className="mt-1 text-sm font-semibold text-ocean">{label}</div>
      <div className="text-[11px] text-muted-foreground">{hint}</div>
    </button>
  );
}

function Field({
  icon,
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-ocean">
        {icon}
        {label}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-input bg-white/60 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
