export function HeroVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(200,30,30,0.12),transparent_34%),radial-gradient(circle_at_12%_82%,rgba(31,107,74,0.1),transparent_40%)]" />
      <div className="hero-hatch absolute inset-0" />

      <div className="absolute -left-10 top-24 hidden h-[70%] w-16 -rotate-90 items-center justify-center md:flex">
        <p className="font-mono-label whitespace-nowrap text-[11px] uppercase tracking-[0.35em] text-[var(--ink-muted)]">
          Adamantina/SP · Delphi · Uniface · SQL · REST · Fiscal
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-[var(--rule)] bg-[color-mix(in_srgb,var(--bg-panel)_80%,transparent)] py-3">
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-10 font-mono-label text-xs uppercase tracking-[0.28em] text-[var(--ink-muted)]">
            {[0, 1].map((copy) => (
              <p key={copy} className="flex gap-10 pr-10">
                <span>Sistemas comerciais</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Financeiro</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Fiscal NFC-e/NF-e</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Integrações REST</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Modelagem SQL</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Sistemas legados</span>
                <span className="text-[var(--stamp)]">●</span>
                <span>Clean Code</span>
                <span className="text-[var(--stamp)]">●</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
