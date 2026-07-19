import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Bubbles, WaveDivider } from "@/components/tulasha/WaterBackground";
import { sendForm } from "@/lib/send-form";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Tulasha Pure Spring Water" },
      { name: "description", content: "Get in touch with Tulasha. Email karanjafrancis091@gmail.com or reach us in South Kinangop." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(1000),
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const res = schema.safeParse(data);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setSending(true);
    try {
      await sendForm("New Tulasha contact message", {
        Name: res.data.name,
        Email: res.data.email,
        Phone: res.data.phone || "—",
        Message: res.data.message,
      });
      setSent(true);
      form.reset();
    } catch {
      toast.error("Could not send message. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="gradient-hero relative overflow-hidden py-20">
        <Bubbles count={10} />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-aqua">Get in Touch</p>
          <h1 className="mt-2 font-display text-5xl text-ocean md:text-6xl">We'd love to hear from you.</h1>
        </div>
        <WaveDivider color="white" />
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-3xl text-ocean">Contact Details</h2>
            <ul className="mt-6 space-y-5">
              {[
                { Icon: Mail, label: "Email", value: "karanjafrancis091@gmail.com" },
                { Icon: Phone, label: "Phone", value: "+254 725 955 393" },
                { Icon: MapPin, label: "Address", value: "P.O Box 246, South Kinangop, Kenya" },
              ].map(({ Icon, label, value }) => (
                <li key={label} className="flex gap-4">
                  <div className="gradient-crystal flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-crystal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
                    <div className="text-ocean">{value}</div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl bg-ice p-5 text-sm text-ocean/80">
              We reply to every enquiry within 24 hours during business days.
            </div>
          </div>

          {sent ? (
            <div className="glass flex flex-col items-center justify-center rounded-3xl p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-aqua/20 animate-[ripple_2s_ease-out_infinite]">
                <CheckCircle2 className="h-8 w-8 text-royal" />
              </div>
              <h2 className="mt-5 font-display text-3xl text-ocean">Thank you!</h2>
              <p className="mt-3 text-muted-foreground">
                Your message has been received. We will contact you shortly.
              </p>
              <button onClick={() => setSent(false)} className="btn-ghost-crystal mt-6">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="glass rounded-3xl p-8">
              <h2 className="font-display text-3xl text-ocean">Send a message</h2>
              <div className="mt-6 grid gap-4">
                <input name="name" placeholder="Your name" className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30" />
                <input name="email" type="email" placeholder="Email address" className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30" />
                <input name="phone" type="tel" placeholder="Phone number (optional)" className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30" />
                <textarea name="message" rows={5} placeholder="How can we help?" className="rounded-2xl border border-input bg-white/70 px-4 py-3 text-sm outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/30" />
                <button type="submit" disabled={sending} className="btn-crystal inline-flex items-center justify-center gap-2 disabled:opacity-70">
                  <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send message"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
