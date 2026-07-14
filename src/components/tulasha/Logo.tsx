import logo from "@/assets/tulasha-logo.png";

export function TulashaLogo({ className = "", size = "h-11" }: { className?: string; size?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={logo}
        alt="Tulasha Pure Spring Water"
        className={`${size} w-auto object-contain drop-shadow-[0_4px_12px_rgba(30,58,138,0.25)]`}
      />
    </div>
  );
}
