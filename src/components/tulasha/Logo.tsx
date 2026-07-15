import logo from "@/assets/tulasha-logo.png";
import brandLogoAsset from "@/assets/tulasha-brand-logo-transparent.png.asset.json";

export function TulashaLogo({
  className = "",
  size = "h-11",
  variant = "circle",
}: {
  className?: string;
  size?: string;
  variant?: "circle" | "full";
}) {
  if (variant === "full") {
    return (
      <div className={`flex items-center ${className}`}>
        <img
          src={brandLogoAsset.url}
          alt="Tulasha Pure Spring Water"
          className={`${size} w-auto object-contain drop-shadow-[0_4px_12px_rgba(30,58,138,0.25)]`}
        />
      </div>
    );
  }
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`${size} aspect-square overflow-hidden rounded-full ring-2 ring-white/70 shadow-crystal bg-white flex items-center justify-center`}
      >
        <img
          src={logo}
          alt="Tulasha Pure Spring Water"
          className="h-full w-full object-cover"
        />
      </div>
      <span className="font-display text-lg font-semibold text-ocean tracking-tight hidden sm:inline">
        Tulasha
      </span>
    </div>
  );
}
