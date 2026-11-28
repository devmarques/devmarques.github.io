import { profile } from "@/data/profile";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <HeroVisual />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="hero-rise font-display text-[clamp(2.75rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-[var(--ink)]">
          {profile.name}
        </p>

        <div className="hero-rise-delay mt-6 max-w-xl md:mt-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">
            {profile.role}
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-[var(--ink)] md:text-3xl">
            {profile.headline}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
            {profile.summary}
          </p>
        </div>

        <div className="hero-rise-delay-2 mt-8 flex flex-wrap gap-3 md:mt-10">
          <a href="#projetos" className="btn-primary">
            Ver projetos
          </a>
          <a href="#contato" className="btn-ghost">
            Contato
          </a>
        </div>
      </div>
    </section>
  );
}
