import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="sobre" className="section-pad border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.4fr] md:gap-16 md:px-8">
        <div>
          <p className="section-kicker">Sobre</p>
          <h2 className="section-title">Quem sou</h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="border-l-2 border-[var(--accent)] pl-4 text-[var(--ink)]">
            {profile.formation}
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            {profile.location} · disponível para oportunidades
          </p>
        </div>
      </div>
    </section>
  );
}
