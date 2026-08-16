import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Droplets, Leaf, Mountain, ShieldCheck, Sparkles, Star } from "lucide-react";
import bottle from "@/assets/tulasha-hero-bottle.png";
import lineupAsset from "@/assets/tulasha-family-lineup.png.asset.json";

import { Bubbles, Ripple, WaveDivider } from "@/components/tulasha/WaterBackground";
import { PRODUCTS } from "@/lib/cart-context";
import { productImage } from "@/components/tulasha/ProductImage";
import { Reveal } from "@/components/tulasha/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tulasha Water | Clean Drinking Water Delivery & Bulk Supplier" },
      { name: "description", content: "Experience premium, naturally filtered spring water from the Aberdares. Fast bottled water delivery and bulk supply plans for homes and offices. Order today!" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* TOP CTA BANNER */}
      <div className="gradient-royal border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-white">
          <p className="text-sm">
            <Sparkles className="mr-2 inline h-4 w-4 text-aqua" />
            Free delivery on your first order — pure spring water at your door.
          </p>
          <div className="flex gap-2">
            <Link to="/checkout" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-royal transition-transform hover:scale-105">
              Order Now
            </Link>
            <Link to="/products" className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              Subscribe
            </Link>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="gradient-hero relative overflow-hidden">
        <Bubbles count={18} />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-aqua/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
          <div className="relative z-10 flex flex-col justify-center">
            <span className="glass mb-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ocean hero-drop">
              <Sparkles className="h-3.5 w-3.5 text-aqua" />
              Sourced from the Aberdare Forest
            </span>
            <h1 className="font-display text-5xl leading-[1.05] text-ocean md:text-6xl">
              <span className="word-rise" style={{ animationDelay: "0.1s" }}>Pure Drinking Water Delivery&nbsp;</span>
              <span className="word-rise text-gradient-royal" style={{ animationDelay: "0.3s" }}>| Sourced from the Aberdare Forest</span>
            </h1>
            <Reveal delay={400}>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Drink Tulasha, Live Healthy, Live Better. Naturally filtered through bamboo roots and volcanic rock — mineralised by nature herself. Get reliable bottled water delivery straight to your home or office.
              </p>
            </Reveal>
            <Reveal delay={550} className="mt-8 flex flex-wrap gap-3">
              <Link to="/checkout" className="btn-crystal inline-flex items-center gap-2">
                Order Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="btn-ghost-crystal inline-flex items-center gap-2">
                Subscribe
              </Link>
            </Reveal>

            <Reveal delay={700} className="mt-12 grid grid-cols-3 gap-4">
              {[
                { k: "100%", v: "Natural spring" },
                { k: "UV", v: "Purified" },
                { k: "1st", v: "Kinangop source" },
              ].map((s) => (
                <div key={s.v} className="glass rounded-2xl p-4 text-center">
                  <div className="font-display text-2xl text-royal">{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="relative flex items-center justify-center">
            <Ripple className="h-80 w-80 md:h-96 md:w-96" />
            <div
              className="pointer-events-none absolute bottom-6 h-16 w-64 rounded-[50%] bg-ocean/25 blur-2xl animate-shadow-pulse"
            />
            <img
              src={bottle}
              alt="Tulasha premium bottled spring water"
              width={520}
              height={780}
              className="relative z-10 max-h-[600px] w-auto drop-shadow-[0_30px_45px_rgba(30,58,138,0.45)] animate-bottle-float hero-drop"
            />
          </div>
        </div>

        <WaveDivider color="white" />
      </section>

      {/* AUTOMATED SERVICES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">Automated Delivery</p>
            <h2 className="mt-3 font-display text-4xl text-ocean md:text-5xl">
              Water that arrives before you ask.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fully automated bottled water supply for homes, offices, and events across Kenya.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <PricingCard
              title="Automatic Home Supply"
              bullets={[
                "Automatic Smart Top-Ups — fresh water arrives before your current bottle runs out",
                "Zero-Ordering Delivery — no calls or reminders needed",
                "Flexible Scheduling — deliveries timed perfectly around your family's routine",
              ]}
              cta="Order for Home"
              to="/checkout"
            />
            <PricingCard
              title="Automated Office & Corporate"
              bullets={[
                "Hands-Off Workspace Supply — refills delivered automatically based on office usage",
                "Scheduled Weekly Restocking — consistent, autopilot deliveries that never disrupt work",
                "Automated Invoicing — seamless digital receipts sent straight to your accounting team",
              ]}
              cta="Request Corporate Trial"
              to="/contact"
              highlight
            />
            <PricingCard
              title="Bulk & Event Supply"
              bullets={[
                "Auto-Calculated Event Volume — tell us your guest count; we handle the math and supply",
                "End-to-End Onsite Logistics — seamless drop-off, setup, and teardown",
                "Custom Branded Bottles — tailored label design and automated printing for your theme",
              ]}
              cta="Get a Custom Quote"
              to="/contact"
            />
          </div>
        </div>
      </section>



      {/* VALUES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">Why Tulasha</p>
            <h2 className="mt-3 font-display text-4xl text-ocean md:text-5xl">
              Nature's finest, refined by science.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-4">
            {[
              { Icon: Mountain, title: "Aberdare Source", desc: "From the highest point of the Aberdare Forest." },
              { Icon: Leaf, title: "Bamboo Filtered", desc: "Cleaned by dense bamboo roots and volcanic rock." },
              { Icon: Droplets, title: "Mineral Rich", desc: "Naturally mineralised for a crisp, refreshing taste." },
              { Icon: ShieldCheck, title: "UV & Carbon", desc: "Microfiltration and UV treatment for absolute purity." },
            ].map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 100} className="glass tilt-3d rounded-3xl p-6">
                <div className="gradient-crystal mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-crystal">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-ocean">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="relative overflow-hidden bg-ice py-24">
        <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-aqua/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-aqua">The Collection</p>
              <h2 className="mt-2 font-display text-4xl text-ocean md:text-5xl">Every size, same purity.</h2>
            </div>
            <Link to="/products" className="btn-ghost-crystal inline-flex items-center gap-2">
              Shop all <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRODUCTS.slice(0, 6).map((p, i) => (
              <Reveal
                key={p.id}
                variant="zoom"
                delay={i * 90}
                className="glass tilt-3d group relative flex flex-col items-center overflow-hidden rounded-3xl p-8"
              >
                <Link to="/products" className="flex flex-col items-center">
                  <div className="absolute inset-x-6 top-6 h-40 rounded-full bg-aqua/20 blur-3xl transition-opacity group-hover:opacity-80" />
                  <img src={productImage(p.id)} alt={p.name} className="relative z-10 h-56 w-auto object-contain" loading="lazy" width={400} height={500} />
                  <h3 className="mt-6 font-display text-2xl text-ocean">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.size} · {p.unit}</p>
                  <div className="mt-3 font-display text-xl text-royal">KSh {p.price}</div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-x-6 inset-y-6 overflow-hidden rounded-[3rem] md:inset-x-12">
          <img
            src={lineupAsset.url}
            alt="Full Tulasha bottled water range from 500ml to 18.9 litres"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-ocean/45" />
        </div>
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-8 py-16 text-center text-white">
          <Sparkles className="h-8 w-8 text-aqua" />
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Drink Tulasha. Live Better.</h2>
          <p className="mt-4 max-w-xl text-white/90">
            Fresh from the Kinangop spring, delivered to your door.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/products" className="rounded-full bg-white px-8 py-3 font-medium text-royal transition-transform hover:scale-105">
              Shop Products
            </Link>
            <Link to="/about" className="rounded-full border border-white/40 px-8 py-3 font-medium text-white transition-colors hover:bg-white/10">
              Our Story
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}

function PricingCard({
  title, bullets, cta, to, highlight,
}: {
  title: string; bullets: string[]; cta: string; to: string; highlight?: boolean;
}) {
  return (
    <Reveal>
      <div
        className={`relative flex h-full flex-col rounded-3xl p-8 transition-transform hover:-translate-y-1 ${
          highlight
            ? "gradient-royal text-white shadow-crystal"
            : "glass border border-ice text-ocean"
        }`}
      >
        {highlight && (
          <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-aqua px-4 py-1 text-xs font-semibold text-ocean shadow">
            <Star className="h-3 w-3" /> Most Popular
          </span>
        )}
        <h3 className={`font-display text-2xl ${highlight ? "text-white" : "text-ocean"}`}>{title}</h3>

        <ul className="mt-6 flex-1 space-y-3 text-sm">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${highlight ? "text-aqua" : "text-royal"}`} />
              <span className={highlight ? "text-white/90" : "text-ocean/80"}>{b}</span>
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-105 ${
            highlight ? "bg-white text-royal" : "bg-royal text-white"
          }`}
        >
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Reveal>
  );
}
