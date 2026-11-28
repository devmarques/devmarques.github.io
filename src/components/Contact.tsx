import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contato" className="section-band">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="kicker">Módulo 05</p>
          <h2 className="section-heading mt-3">Canal direto</h2>
          <p className="mt-4 max-w-xl text-[var(--ink-muted)]">
            Aberto a vagas e conversas sobre ERP, fiscal, integrações REST e
            evolução de sistemas corporativos.
          </p>
        </div>

        <div className="module-frame p-5 md:p-6">
          <div className="field-row">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              E-mail
            </p>
            <a href={`mailto:${profile.email}`} className="text-lg hover:text-[var(--stamp)]">
              {profile.email}
            </a>
          </div>
          <div className="field-row">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Telefone
            </p>
            <a href={`tel:+55${profile.phone.replace(/\D/g, "")}`}>{profile.phone}</a>
          </div>
          <div className="field-row">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              WhatsApp
            </p>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg hover:text-[var(--stamp)]"
            >
              Conversar no WhatsApp
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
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
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
