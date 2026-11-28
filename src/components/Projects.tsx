import { projects } from "@/data/profile";

export function Projects() {
  return (
    <section id="projetos" className="section-band bg-[color-mix(in_srgb,var(--bg-panel)_65%,transparent)]">
      <div className="shell">
        <p className="kicker">Módulo 04</p>
        <h2 className="section-heading mt-3">Protocolo de entregas</h2>
        <p className="mt-3 max-w-2xl text-[var(--ink-muted)]">
          Cada item é uma fatia real da atuação profissional. Troque os links pelos
          repositórios públicos quando quiser expor código.
        </p>

        <ol className="mt-10 space-y-4">
          {projects.map((project, index) => (
            <li key={project.title}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="module-frame group grid gap-4 p-4 transition-transform duration-300 hover:-translate-y-1 md:grid-cols-[88px_1fr_auto] md:items-center md:gap-6 md:p-5"
              >
                <div className="font-mono-label text-sm text-[var(--stamp)]">
                  ENT-{String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                    {project.kind}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
                    {project.description}
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono-label text-[11px] uppercase tracking-[0.1em]">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </p>
                </div>

                <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--stamp)] transition-transform duration-300 group-hover:translate-x-1">
                  Abrir →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
