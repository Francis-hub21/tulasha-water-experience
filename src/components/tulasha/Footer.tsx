import { Link } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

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
                <Link to="/products" className="transition-colors hover:text-aqua">
                  South Kinangop (Source)
                </Link>
              </li>
              <li>
                <Link to="/water-delivery-naivasha" className="transition-colors hover:text-aqua">
                  Water Delivery in Naivasha
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-aqua">
                  Water Delivery in Nairobi
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-aqua">
                  Water Delivery in Nakuru
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <a
                  href="mailto:karanjafrancis091@gmail.com"
                  className="flex items-center gap-3 transition-colors hover:text-aqua"
                >
                  <Mail className="h-4 w-4 shrink-0 text-aqua" /> karanjafrancis091@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+254725955393"
                  className="flex items-center gap-3 transition-colors hover:text-aqua"
                >
                  <Phone className="h-4 w-4 shrink-0 text-aqua" /> +254 725 955 393
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-aqua"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-aqua" /> WhatsApp Order Line
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua" /> P.O Box 246, South Kinangop, Kenya
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg">Direct Order</h4>
            <p className="text-sm text-white/70">
              Need fast bottled water or 18.9L refills for your home, shop, or event?
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                to="/products"
                className="rounded-full bg-aqua px-5 py-2.5 text-center text-sm font-semibold text-ocean transition-transform hover:scale-105"
              >
                Order Online
              </Link>
              <a
                href="https://wa.me."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-5 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Tulasha Pure Spring Water. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
