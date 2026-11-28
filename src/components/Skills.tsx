import { skills } from "@/data/profile";

const groups = [
  { title: "Linguagens", items: skills.languages },
  { title: "Bancos de dados", items: skills.databases },
  { title: "Arquitetura e práticas", items: skills.practices },
  { title: "Ferramentas", items: skills.tools },
] as const;

export function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-[var(--line)] bg-[var(--bg-deep)]/45">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="section-kicker">Competências</p>
        <h2 className="section-title">Stack e práticas</h2>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--line)] pb-2 text-sm text-[var(--ink-muted)]"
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
