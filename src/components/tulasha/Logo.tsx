export function TulashaLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="tuLogo" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--royal)" />
            <stop offset="100%" stopColor="var(--aqua)" />
          </linearGradient>
        </defs>
        <path
          d="M20 3c4 6 10 10 10 18a10 10 0 1 1-20 0C10 13 16 9 20 3z"
          fill="url(#tuLogo)"
        />
        <path
          d="M20 12c1.6 2.6 4 4.4 4 8a4 4 0 1 1-8 0c0-3.6 2.4-5.4 4-8z"
          fill="white"
          opacity="0.5"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-wide text-ocean">
        TULASHA
      </span>
    </div>
  );
}
