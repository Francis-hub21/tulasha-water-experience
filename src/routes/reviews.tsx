import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { useReviews } from "@/lib/reviews-store";
import { Bubbles, WaveDivider } from "@/components/tulasha/WaterBackground";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — Tulasha" },
      { name: "description", content: "Read what customers say about Tulasha spring water and leave your own review." },
    ],
  }),
  component: Reviews,
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(60),
  rating: z.number().min(1).max(5),
  message: z.string().trim().min(10, "Tell us a little more").max(500),
});

function Reviews() {
  const { reviews, add } = useReviews();
  const [rating, setRating] = useState(5);
  const [featureIndex, setFeatureIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setFeatureIndex((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, [reviews.length]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = { name: String(f.get("name") || ""), rating, message: String(f.get("message") || "") };
    const res = schema.safeParse(data);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    add(res.data);
    toast.success("Thanks for your review!");
    e.currentTarget.reset();
    setRating(5);
  };

  const featured = reviews[featureIndex];

  return (
    <>
      <section className="gradient-hero relative overflow-hidden py-20">
        <Bubbles count={10} />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-aqua">Testimonials</p>
          <h1 className="mt-2 font-display text-5xl text-ocean md:text-6xl">Loved from the first sip.</h1>
        </div>
        <WaveDivider color="white" />
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          {featured && (
            <div key={featured.id} className="glass rounded-[2rem] p-10 text-center animate-fade-up">
              <Stars value={featured.rating} />
              <p className="mx-auto mt-6 max-w-2xl font-display text-2xl leading-relaxed text-ocean md:text-3xl">
                “{featured.message}”
              </p>
              <div className="mt-6 text-sm text-muted-foreground">— {featured.name}</div>
            </div>
          )}

          <div className="mt-6 flex justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setFeatureIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === featureIndex ? "w-8 bg-royal" : "w-2 bg-border"}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl text-ocean md:text-4xl">All Reviews</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <article key={r.id} className="glass tilt-3d rounded-3xl p-6">
                <Stars value={r.rating} />
                <p className="mt-4 text-sm leading-relaxed text-ocean/90">“{r.message}”</p>
                <div className="mt-6 flex items-center justify-between text-xs">
                  <span className="font-semibold text-ocean">{r.name}</span>
                  <span className="text-muted-foreground">{r.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-2xl px-6">
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-3xl text-ocean">Share your experience</h2>
            <p className="mt-1 text-sm text-muted-foreground">We'd love to hear about your Tulasha moment.</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <input
                name="name"
                placeholder="Your name"
                className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
              />
              <div className="flex items-center gap-2">
                <span className="text-sm text-ocean">Rating:</span>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="transition-transform hover:scale-110"
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  >
                    <Star className={`h-6 w-6 ${n <= rating ? "fill-aqua text-aqua" : "text-border"}`} />
                  </button>
                ))}
              </div>
              <textarea
                name="message"
                rows={4}
                placeholder="Your review..."
                className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30"
              />
              <button type="submit" className="btn-crystal justify-self-start">Submit Review</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex justify-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`h-5 w-5 ${n <= value ? "fill-aqua text-aqua" : "text-border"}`} />
      ))}
    </div>
  );
}
