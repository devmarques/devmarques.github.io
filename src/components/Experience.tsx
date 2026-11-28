import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section id="experiencia" className="section-band">
      <div className="shell">
        <p className="kicker">Módulo 03</p>
        <h2 className="section-heading mt-3">Linha do tempo</h2>

        <div className="mt-10 module-frame overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--rule-strong)] font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">Cód.</th>
                <th className="px-4 py-3 font-medium">Empresa / papel</th>
                <th className="px-4 py-3 font-medium">Período</th>
                <th className="px-4 py-3 font-medium">Entregas</th>
              </tr>
            </thead>
            <tbody>
              {experience.map((job, index) => (
                <tr
                  key={job.company}
                  className="border-b border-[var(--rule)] align-top transition-colors hover:bg-[color-mix(in_srgb,var(--stamp)_6%,transparent)]"
                >
                  <td className="px-4 py-5 font-mono-label text-sm text-[var(--stamp)]">
                    XP-{String(index + 1).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-5">
                    <p className="font-display text-xl font-bold uppercase tracking-tight">
                      {job.company}
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">{job.role}</p>
                  </td>
                  <td className="px-4 py-5 font-mono-label text-xs uppercase tracking-[0.1em]">
                    {job.period}
                  </td>
                  <td className="px-4 py-5">
                    <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
                      {job.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1 text-[var(--signal)]">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
