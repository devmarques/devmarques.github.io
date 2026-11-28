export function HeroVisual() {
  return (
    <div
      className="hero-visual absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(11,122,106,0.18),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgba(43,90,138,0.14),transparent_50%),linear-gradient(160deg,var(--bg)_0%,var(--bg-deep)_100%)]" />

      <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      <svg
        className="absolute -right-[8%] top-[8%] h-[84%] w-[70%] max-w-none text-[var(--ink)] opacity-[0.09] md:opacity-[0.12]"
        viewBox="0 0 640 640"
        fill="none"
      >
        <rect x="48" y="72" width="220" height="140" stroke="currentColor" strokeWidth="2" />
        <rect x="300" y="72" width="220" height="140" stroke="currentColor" strokeWidth="2" />
        <rect x="48" y="260" width="472" height="180" stroke="currentColor" strokeWidth="2" />
        <path d="M158 212v48M410 212v48M284 440v72" stroke="currentColor" strokeWidth="2" />
        <circle cx="158" cy="260" r="6" fill="currentColor" />
        <circle cx="410" cy="260" r="6" fill="currentColor" />
        <circle cx="284" cy="440" r="6" fill="currentColor" />
        <rect x="220" y="512" width="128" height="56" stroke="currentColor" strokeWidth="2" />
        <path
          d="M80 100h40M80 120h64M320 100h40M320 120h72M80 300h96M80 320h48M80 340h120"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>

      <div className="hero-orbit absolute right-[6%] top-[22%] hidden h-64 w-64 rounded-full border border-[var(--accent)]/30 md:block" />
      <div className="hero-orbit-delay absolute right-[12%] top-[30%] hidden h-40 w-40 rounded-full border border-[var(--steel)]/25 md:block" />

      <p className="pointer-events-none absolute bottom-[12%] right-[6%] select-none font-display text-[clamp(5rem,18vw,11rem)] font-bold leading-none tracking-tighter text-[var(--ink)]/[0.06]">
        WM
      </p>
    </div>
  );
}
