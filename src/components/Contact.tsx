import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contato" className="section-pad border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="section-kicker">Contato</p>
        <h2 className="section-title">Vamos conversar</h2>
        <p className="mt-3 max-w-xl text-[var(--ink-muted)]">
          Aberto a vagas e conversas sobre sistemas ERP, integrações e evolução de
          aplicações corporativas.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            {profile.email}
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
          <a href={`tel:+55${profile.phone.replace(/\D/g, "")}`} className="text-sm text-[var(--ink-muted)] underline-offset-4 hover:underline">
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
