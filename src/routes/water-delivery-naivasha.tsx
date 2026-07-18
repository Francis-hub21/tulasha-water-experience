import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Phone, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { Bubbles, Ripple, WaveDivider } from "@/components/tulasha/WaterBackground";
import { Reveal } from "@/components/tulasha/Reveal";
import bottle from "@/assets/tulasha-hero-bottle.png";

export const Route = createFileRoute("/water-delivery-naivasha")({
  head: () => ({
    meta: [
      { title: "Water Delivery in Naivasha | Tulasha Pure Spring Water" },
      {
        name: "description",
        content:
          "Reliable, fast bottled water delivery in Naivasha. Homes, offices, and hotels served with premium Tulasha spring water from the Aberdares. Order today.",
      },
      { property: "og:title", content: "Water Delivery in Naivasha | Tulasha" },
      {
        property: "og:description",
        content:
          "Same-day bottled and refill water delivery across Naivasha town, Karagita, Kihoto, Mai Mahiu, and lakeside estates.",
      },
      { property: "og:url", content: "/water-delivery-naivasha" },
    ],
    links: [{ rel: "canonical", href: "/water-delivery-naivasha" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Tulasha Water — Naivasha Delivery",
          areaServed: "Naivasha, Kenya",
          telephone: "+254725955393",
          email: "karanjafrancis091@gmail.com",
        }),
      },
    ],
  }),
  component: NaivashaPage,
});

function NaivashaPage() {
  return (
    <>
      {/* HERO */}
      <section className="gradient-hero relative overflow-hidden">
        <Bubbles count={14} />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-2 md:py-28">
          <div className="relative z-10 flex flex-col justify-center">
            <span className="glass mb-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-ocean">
              <MapPin className="h-3.5 w-3.5 text-aqua" /> Serving Naivasha & the Rift Valley
            </span>
            <h1 className="font-display text-4xl leading-[1.1] text-ocean md:text-6xl">
              Premium Water Delivery in <span className="text-gradient-royal">Naivasha</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Fast, dependable bottled and refill water delivery for Naivasha homes, offices, hotels, and events —
              pure spring water sourced from the Aberdare Forest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/checkout" className="btn-crystal inline-flex items-center gap-2">
                Order Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+254725955393" className="btn-ghost-crystal inline-flex items-center gap-2">
                <Phone className="h-4 w-4" /> Call to Subscribe
              </a>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <Ripple className="h-72 w-72 md:h-96 md:w-96" />
            <img
              src={bottle}
              alt="Tulasha water delivery in Naivasha"
              className="relative z-10 max-h-[520px] w-auto drop-shadow-[0_30px_45px_rgba(30,58,138,0.45)] animate-bottle-float"
            />
          </div>
        </div>
        <WaveDivider color="white" />
      </section>

      {/* FEATURES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">Why Naivasha Chooses Tulasha</p>
            <h2 className="mt-3 font-display text-4xl text-ocean md:text-5xl">
              The trusted local water partner.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              { icon: Truck, title: "Same-Day Delivery", copy: "Order before noon and receive your bottles the same day across Naivasha town and neighbouring estates." },
              { icon: ShieldCheck, title: "Certified Pure Spring", copy: "Naturally filtered through bamboo roots and volcanic rock — never tap-processed, never mixed." },
              { icon: Clock, title: "Recurring Subscriptions", copy: "Set weekly or monthly deliveries so your home or office never runs dry." },
            ].map((f) => (
              <Reveal key={f.title}>
                <div className="glass h-full rounded-3xl p-8">
                  <div className="gradient-crystal flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-crystal">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-ocean">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS SERVED */}
      <section className="bg-ice py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display text-4xl text-ocean md:text-5xl">Areas We Serve</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              We deliver Tulasha across Naivasha town and surrounding areas — with dedicated routes for hotels and lakeside estates.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              "Naivasha Town", "Karagita", "Kihoto", "Kayole", "Mirera",
              "Kongoni", "Lakeside Estates", "Mai Mahiu", "Longonot",
              "Moi Ndabi", "North Lake", "South Lake",
            ].map((area) => (
              <div key={area} className="glass flex items-center gap-2 rounded-2xl px-4 py-3 text-sm text-ocean">
                <MapPin className="h-4 w-4 text-royal" /> {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">Naivasha Loves Tulasha</p>
            <h2 className="mt-3 font-display text-4xl text-ocean md:text-5xl">What our customers say.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { name: "Wanjiku M.", area: "Karagita", quote: "Tulasha never lets me down. My family drinks nothing else — the water tastes clean and fresh." },
              { name: "James O.", area: "Naivasha Town", quote: "We use Tulasha in the office. Delivery is on time every single week and the team is friendly." },
              { name: "Aisha K.", area: "Lakeside", quote: "As a hotelier, quality matters. Tulasha is our house water — guests always compliment it." },
            ].map((t) => (
              <Reveal key={t.name}>
                <div className="glass h-full rounded-3xl p-8">
                  <div className="flex gap-1 text-aqua">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-ocean/90">"{t.quote}"</p>
                  <div className="mt-6 text-sm">
                    <div className="font-semibold text-ocean">{t.name}</div>
                    <div className="text-muted-foreground">{t.area}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="gradient-royal absolute inset-x-6 inset-y-6 rounded-[3rem] md:inset-x-12" />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-8 py-16 text-center text-white">
          <Sparkles className="h-8 w-8 text-aqua" />
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Ready for pure water in Naivasha?</h2>
          <p className="mt-4 max-w-xl text-white/80">
            Subscribe today or place a one-time order — we'll be at your door before you know it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/checkout" className="rounded-full bg-white px-8 py-3 font-medium text-royal transition-transform hover:scale-105">
              Order Now
            </Link>
            <Link to="/products" className="rounded-full border border-white/30 px-8 py-3 font-medium text-white transition-colors hover:bg-white/10">
              Subscribe
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
