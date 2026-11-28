import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="sobre" className="section-band">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.35fr]">
        <div>
          <p className="kicker">Módulo 01</p>
          <h2 className="section-heading mt-3">Quem opera o sistema</h2>
        </div>

        <div className="module-frame p-5 md:p-7">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="field-row md:col-span-2">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Identificação
              </p>
              <p className="font-display text-2xl font-bold uppercase tracking-tight">
                {profile.fullName}
              </p>
            </div>

            {profile.about.map((paragraph, index) => (
              <div key={paragraph} className="field-row md:col-span-2">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  Bloco {String(index + 1).padStart(2, "0")}
                </p>
                <p className="text-[var(--ink-muted)] leading-relaxed">{paragraph}</p>
              </div>
            ))}

            <div className="field-row">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Formação
              </p>
              <p>{profile.formation}</p>
            </div>

            <div className="field-row">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Base
              </p>
              <p>
                {profile.location} · disponível para oportunidades
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
