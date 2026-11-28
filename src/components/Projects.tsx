import { projects } from "@/data/profile";

export function Projects() {
  return (
    <section id="projetos" className="section-pad border-t border-[var(--line)] bg-[var(--bg-deep)]/45">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="section-kicker">Portfólio</p>
        <h2 className="section-title">Projetos e entregas</h2>
        <p className="mt-3 max-w-2xl text-[var(--ink-muted)]">
          Destaques da atuação profissional. Substitua os links pelos repositórios
          públicos do GitHub quando quiser expor o código.
        </p>

        <ul className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {projects.map((project) => (
            <li key={project.title}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-row group flex flex-col gap-4 py-7 transition-colors md:flex-row md:items-end md:justify-between md:gap-10"
              >
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                    {project.kind}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-1 md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[var(--ink-muted)]">{project.description}</p>
                  <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--ink)]/70">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-medium text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1">
                  Abrir →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
