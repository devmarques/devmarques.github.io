import { profile } from "@/data/profile";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-24 pt-28 md:items-center md:pb-28 md:pt-24"
    >
      <HeroVisual />

      <div className="shell relative z-10 grid w-full gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
        <div>
          <p className="anim-rise kicker">
            Documento WM-00 · {profile.yearsExperience} anos em ERP
          </p>

          <h1 className="anim-rise-2 mt-5 font-display text-[clamp(3.4rem,13vw,8.2rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-[var(--ink)]">
            Willian
            <br />
            Marques
          </h1>

          <p className="anim-rise-3 mt-7 max-w-2xl border-l-[3px] border-[var(--stamp)] pl-4 text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
            {profile.summary}
          </p>

          <div className="anim-rise-3 mt-8 flex flex-wrap gap-3">
            <a href="#experiencia" className="btn-primary">
              Ver experiência
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <aside className="anim-stamp relative mx-auto w-full max-w-xs lg:mx-0 lg:justify-self-end">
          <div className="module-frame rotate-[-2deg] p-5">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Carimbo de disponibilidade
            </p>
            <p className="mt-4 font-display text-3xl font-bold uppercase leading-none tracking-tight text-[var(--stamp)]">
              Aberto
              <br />
              a vagas
            </p>
            <div className="mt-5 space-y-2 border-t border-dashed border-[var(--rule-strong)] pt-4 font-mono-label text-[11px] uppercase tracking-[0.12em]">
              <p>{profile.role}</p>
              <p>{profile.location}</p>
              <p>Comercial · Financeiro · Fiscal</p>
              <p>{profile.formation.status} · ADS Uniasselvi</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
