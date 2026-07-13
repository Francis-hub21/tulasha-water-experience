import { createFileRoute } from "@tanstack/react-router";
import { Award, Droplets, Leaf, Mountain, ShieldCheck, Sparkles, Heart, Recycle } from "lucide-react";
import spring from "@/assets/spring-source.jpg";
import { Bubbles, WaveDivider } from "@/components/tulasha/WaterBackground";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Tulasha — Pure Spring Water from Aberdare Forest" },
      { name: "description", content: "The story of Tulasha: sourced from the historic Tulasha Spring in Kinangop, naturally filtered through bamboo and volcanic rock." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="gradient-hero relative overflow-hidden py-24">
        <Bubbles count={12} />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-aqua">Our Story</p>
          <h1 className="mt-3 font-display text-5xl text-ocean md:text-6xl">
            Purity begins at nature's finest source.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Welcome to Tulasha Pure Spring Water. Traced to the highest point of the Aberdare Forest, cleaned by thickets of bamboo roots and volcanic rock, and opening at the historic Tulasha Spring in Kinangop.
          </p>
        </div>
        <WaveDivider color="white" />
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-crystal">
            <img src={spring} alt="Spring source in the Aberdare Forest" className="h-[480px] w-full object-cover" loading="lazy" width={1600} height={1000} />
            <div className="absolute inset-0 bg-gradient-to-t from-ocean/40 via-transparent to-transparent" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">The Journey</p>
            <h2 className="mt-2 font-display text-4xl text-ocean">From forest canopy to your glass.</h2>
            <ul className="mt-8 space-y-6">
              {[
                { Icon: Mountain, t: "Aberdare Highlands", d: "Tulasha Spring Water traces its source from the highest point of Aberdare forest." },
                { Icon: Leaf, t: "Natural Filtration", d: "It's cleaned by thickets of bamboo roots and seeps through volcanic rocks." },
                { Icon: Droplets, t: "The Tulasha Spring", d: "Purified and mineralised by nature, it opens up at the oldest known natural spring in Kinangop." },
                { Icon: ShieldCheck, t: "Refined by Science", d: "We subject Tulasha Water to carbon and microfiltration and UV treatment for the best quality drinking water." },
              ].map(({ Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <div className="gradient-crystal flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-crystal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-lg text-ocean">{t}</div>
                    <div className="text-sm text-muted-foreground">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="relative overflow-hidden bg-ice py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
          {[
            { title: "Our Mission", body: "To provide safe, refreshing, naturally sourced drinking water that promotes healthier living while maintaining the highest standards of quality and customer satisfaction.", Icon: Heart },
            { title: "Our Vision", body: "To become Kenya's most trusted and preferred premium bottled water brand by delivering exceptional quality, sustainability, and innovation.", Icon: Sparkles },
          ].map(({ title, body, Icon }) => (
            <div key={title} className="glass rounded-3xl p-10">
              <div className="gradient-royal mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-crystal">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl text-ocean">{title}</h3>
              <p className="mt-3 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-aqua">Core Values</p>
            <h2 className="mt-2 font-display text-4xl text-ocean md:text-5xl">What we stand for.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              { Icon: Droplets, t: "Purity" },
              { Icon: Award, t: "Quality" },
              { Icon: ShieldCheck, t: "Integrity" },
              { Icon: Recycle, t: "Sustainability" },
              { Icon: Heart, t: "Customer Satisfaction" },
              { Icon: Sparkles, t: "Innovation" },
            ].map(({ Icon, t }) => (
              <div key={t} className="glass flex items-center gap-4 rounded-2xl p-5">
                <div className="gradient-crystal flex h-11 w-11 items-center justify-center rounded-xl text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-display text-xl text-ocean">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden py-24">
        <div className="gradient-royal absolute inset-x-6 inset-y-6 rounded-[3rem] md:inset-x-12" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-8 py-16 text-white md:grid-cols-4">
          {[
            { k: "3,000m", v: "Source altitude" },
            { k: "100%", v: "Natural spring" },
            { k: "24/7", v: "Quality control" },
            { k: "1st", v: "In Kinangop" },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <div className="font-display text-5xl">{s.k}</div>
              <div className="mt-2 text-sm text-white/70">{s.v}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
