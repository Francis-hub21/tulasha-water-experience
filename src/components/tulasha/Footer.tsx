import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { WaveDivider } from "./WaterBackground";
import footerLogoAsset from "@/assets/tulasha-footer-logo-transparent.png.asset.json";

export function Footer() {
  return (
    <footer className="relative mt-24 text-white">
      <WaveDivider color="var(--deep)" />
      <div className="gradient-royal">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-5">
          <div>
            <div className="relative mb-4 flex h-56 items-center justify-center">
              <div className="pointer-events-none absolute bottom-4 h-8 w-48 rounded-[50%] bg-black/40 blur-xl animate-shadow-pulse" />
              <img
                src={footerLogoAsset.url}
                alt="Tulasha logo"
                className="relative z-10 h-44 w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] animate-bottle-float"
              />
            </div>
            <p className="text-sm text-white/70">
              Pure spring water from the Aberdare Forest. Naturally purified, mineralised by nature, delivered with care.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass-dark flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-110"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Explore</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Products", "/products"],
                ["Reviews", "/reviews"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="transition-colors hover:text-aqua">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Service Areas</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/water-delivery-naivasha" className="transition-colors hover:text-aqua">
                  Water Delivery in Naivasha
                </Link>
              </li>
              <li className="text-white/50">Nairobi · coming soon</li>
              <li className="text-white/50">Nakuru · coming soon</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-aqua" /> karanjafrancis091@gmail.com</li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-aqua" /> +254 725 955 393</li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-aqua" /> P.O Box 246, South Kinangop, Kenya</li>
            </ul>
          </div>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-aqua" /> P.O Box 246, South Kinangop, Kenya</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Newsletter</h4>
            <p className="text-sm text-white/70">Get fresh news from the source.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="glass-dark flex-1 rounded-full px-4 py-2 text-sm text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-aqua"
              />
              <button className="rounded-full bg-aqua px-4 py-2 text-sm font-medium text-ocean transition-transform hover:scale-105">
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Tulasha Pure Spring Water. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
