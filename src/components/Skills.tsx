import { skills } from "@/data/profile";

const groups = [
  { code: "LG", title: "Linguagens", items: skills.languages },
  { code: "DB", title: "Bancos", items: skills.databases },
  { code: "AR", title: "Arquitetura", items: skills.practices },
  { code: "TL", title: "Ferramentas", items: skills.tools },
] as const;

export function Skills() {
  return (
    <section id="skills" className="section-band bg-[color-mix(in_srgb,var(--bg-panel)_65%,transparent)]">
      <div className="shell">
        <p className="kicker">Módulo 02</p>
        <h2 className="section-heading mt-3">Inventário técnico</h2>
        <p className="mt-3 max-w-2xl text-[var(--ink-muted)]">
          Catálogo do que uso no dia a dia para manter ERP, fiscal e integrações no ar.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.code} className="module-frame overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--rule)] px-4 py-3">
                <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                  {group.title}
                </h3>
                <span className="font-mono-label text-[11px] text-[var(--stamp)]">
                  #{group.code}
                </span>
              </div>
              <ul className="grid grid-cols-2 gap-px bg-[var(--rule)] sm:grid-cols-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="bg-[color-mix(in_srgb,var(--bg)_88%,white)] px-3 py-3 font-mono-label text-xs uppercase tracking-[0.08em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
