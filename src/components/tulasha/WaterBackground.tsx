export function Bubbles({ count = 14 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const size = 8 + Math.random() * 28;
        const left = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = 8 + Math.random() * 10;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              bottom: `-${size}px`,
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(120,190,230,0.3) 60%, transparent 70%)",
              animation: `bubble ${duration}s linear ${delay}s infinite`,
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
    </div>
  );
}

export function WaveDivider({ flip = false, color = "white" }: { flip?: boolean; color?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="block w-full"
      style={{ height: 80, transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden
    >
      <path
        fill={color}
        d="M0,64L60,58.7C120,53,240,43,360,53.3C480,64,600,96,720,96C840,96,960,64,1080,58.7C1200,53,1320,75,1380,85.3L1440,96L1440,120L0,120Z"
      />
    </svg>
  );
}

export function Ripple({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute inset-0 rounded-full border border-aqua/40"
          style={{ animation: `ripple 3s ease-out ${i * 1}s infinite` }}
        />
      ))}
    </div>
  );
}
