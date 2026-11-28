import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="sobre" className="section-band">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.35fr]">
        <div>
          <p className="kicker">Módulo 01</p>
          <h2 className="section-heading mt-3">Resumo profissional</h2>
          <p className="mt-4 font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {profile.yearsExperience} anos · {profile.role}
          </p>
        </div>

        <div className="space-y-4">
          <div className="module-frame p-5 md:p-7">
            <div className="field-row md:col-span-2">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Identificação
              </p>
              <p className="font-display text-2xl font-bold uppercase tracking-tight">
                {profile.fullName}
              </p>
            </div>

            <div className="field-row">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Resumo
              </p>
              <p className="leading-relaxed text-[var(--ink-muted)]">{profile.summary}</p>
            </div>

            <div className="field-row">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Atuação técnica
              </p>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                {profile.summarySecondary}
              </p>
            </div>

            <div className="field-row">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Contato
              </p>
              <p className="text-sm leading-relaxed">
                {profile.location} · {profile.phone} · {profile.email}
              </p>
              <div className="mt-2 flex flex-wrap gap-4">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--stamp)] hover:underline"
                >
                  WhatsApp
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[var(--stamp)] hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="module-frame p-5">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Domínios
              </p>
              <ul className="mt-3 space-y-2">
                {profile.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="border-b border-[var(--rule)] pb-2 font-mono-label text-xs uppercase tracking-[0.08em]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="module-frame p-5">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Formação
              </p>
              <p className="mt-3 font-display text-xl font-bold uppercase leading-tight tracking-tight">
                {profile.formation.course}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {profile.formation.institution}
              </p>
              <p className="mt-4 inline-block border border-[var(--stamp)] px-2 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--stamp)]">
                {profile.formation.status}
              </p>

              <p className="mt-6 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Perfil
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.traits.map((trait) => (
                  <li
                    key={trait}
                    className="border border-[var(--rule-strong)] px-2 py-1 font-mono-label text-[10px] uppercase tracking-[0.1em]"
                  >
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
