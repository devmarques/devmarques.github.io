import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section id="experiencia" className="section-pad border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="section-kicker">Trajetória</p>
        <h2 className="section-title">Experiência</h2>

        <ol className="mt-12 space-y-0">
          {experience.map((job, index) => (
            <li
              key={job.company}
              className="grid gap-4 border-t border-[var(--line)] py-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] md:gap-12"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")} · {job.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[var(--ink)] md:text-2xl">
                  {job.company}
                </h3>
                <p className="mt-1 text-[var(--ink-muted)]">{job.role}</p>
              </div>
              <ul className="space-y-2 text-[var(--ink-muted)]">
                {job.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
